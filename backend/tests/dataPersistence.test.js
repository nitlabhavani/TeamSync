// Persistence & Non-Destructive Seeding Tests
process.env.NODE_ENV = "test";
if (!process.env.JWT_SECRET) process.env.JWT_SECRET = "test-only-jwt-secret";
if (!process.env.REFRESH_TOKEN_SECRET) process.env.REFRESH_TOKEN_SECRET = "test-only-refresh-secret";

const mockHttp = require("http");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const mockMongoose = require("mongoose");

// In-memory store backing Mongoose models for persistence & seed tests
const mockStore = {
  User: [],
  Group: [],
  Task: [],
  Meeting: [],
  Milestone: [],
  Message: [],
  ReviewRound: [],
  PeerReview: [],
  Badge: [],
  ActivityLog: [],
  Invitation: [],
  FileAsset: [],
};

const resetStore = () => {
  Object.keys(mockStore).forEach((k) => {
    mockStore[k].length = 0;
  });
};

const mockClone = (v) => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));

function mockMatchesValue(actual, expected) {
  const normActual = actual && typeof actual === "object" && actual._id ? actual._id : actual;
  const normExpected = expected && typeof expected === "object" && expected._id ? expected._id : expected;
  if (expected && typeof expected === "object" && !Array.isArray(expected) && !(expected instanceof mockMongoose.Types.ObjectId) && !expected._id) {
    if (Array.isArray(expected.$in)) {
      return expected.$in.some((item) => String(normActual) === String(item));
    }
    if (Array.isArray(expected.$nin)) {
      return !expected.$nin.some((item) => String(normActual) === String(item));
    }
    if (expected.$ne !== undefined) {
      return String(normActual) !== String(expected.$ne);
    }
  }
  if (Array.isArray(actual)) {
    return actual.some((item) => String(item?._id || item) === String(normExpected));
  }
  return String(normActual) === String(normExpected);
}

function mockMatchesFilter(doc, filter = {}) {
  return Object.entries(filter).every(([key, expected]) => {
    if (key === "$or" && Array.isArray(expected)) {
      return expected.some((sub) => mockMatchesFilter(doc, sub));
    }
    return mockMatchesValue(doc[key], expected);
  });
}

function mockWrapDoc(collectionName, raw) {
  const doc = { ...raw };
  if (!doc._id) doc._id = new mockMongoose.Types.ObjectId();
  doc.id = String(doc._id);
  if (collectionName === "Task") {
    if (!Array.isArray(doc.submissions)) doc.submissions = [];
    doc.submissions.id = (subId) => doc.submissions.find((s) => String(s._id) === String(subId)) || null;
  }
  doc.markModified = jest.fn();
  doc.populate = jest.fn().mockImplementation(async (fieldPath) => {
    mockPopulateDocFields(doc, fieldPath);
    return doc;
  });
  doc.toObject = () => ({ ...doc });
  doc.toJSON = () => {
    const out = { ...doc, id: String(doc._id) };
    if (collectionName === "Task") {
      out.latestSubmission = doc.submissions?.length ? doc.submissions[doc.submissions.length - 1] : null;
    }
    delete out.save;
    delete out.populate;
    delete out.toJSON;
    delete out.toObject;
    delete out.markModified;
    return out;
  };
  doc.save = jest.fn().mockImplementation(async () => {
    if (collectionName === "Task") {
      const finished = doc.status === "done" || doc.status === "completed";
      if (finished) {
        doc.completedAt = doc.completedAt || new Date();
      } else {
        doc.completedAt = undefined;
        doc.completedBy = null;
      }
      doc.submissions.forEach((s) => {
        if (!s._id) s._id = new mockMongoose.Types.ObjectId();
      });
    }
    const list = mockStore[collectionName];
    const idx = list.findIndex((item) => String(item._id) === String(doc._id));
    const snapshot = { ...doc };
    delete snapshot.save;
    delete snapshot.populate;
    delete snapshot.toJSON;
    delete snapshot.toObject;
    delete snapshot.markModified;
    if (idx >= 0) list[idx] = snapshot;
    else list.push(snapshot);
    return doc;
  });
  return doc;
}

function mockPopulateDocFields(doc, fieldPath) {
  if (!doc || !fieldPath) return doc;
  const fields = String(fieldPath).split(" ");
  for (const field of fields) {
    if (field === "guide" || field === "leader" || field === "assignee" || field === "completedBy") {
      const val = doc[field];
      if (val && typeof val !== "object") {
        const u = mockStore.User.find((x) => String(x._id) === String(val));
        if (u) doc[field] = { _id: u._id, id: String(u._id), name: u.name, email: u.email, color: u.color, avatar: u.avatar || "" };
      }
    } else if (field === "members" && Array.isArray(doc.members)) {
      doc.members = doc.members.map((m) => {
        const id = m?._id || m;
        const u = mockStore.User.find((x) => String(x._id) === String(id));
        return u ? { _id: u._id, id: String(u._id), name: u.name, email: u.email, color: u.color, dept: u.dept || "" } : m;
      });
    } else if (field === "group" && doc.group && typeof doc.group !== "object") {
      const g = mockStore.Group.find((x) => String(x._id) === String(doc.group));
      if (g) doc.group = { _id: g._id, id: String(g._id), name: g.name, project: g.project, description: g.description || "", guide: g.guide, leader: g.leader };
    } else if (field === "submissions.student" && Array.isArray(doc.submissions)) {
      doc.submissions = doc.submissions.map((s) => {
        const id = s.student?._id || s.student;
        const u = mockStore.User.find((x) => String(x._id) === String(id));
        return u ? { ...s, student: { _id: u._id, id: String(u._id), name: u.name, email: u.email, avatar: u.avatar || "" } } : s;
      });
    } else if (field === "submissions.reviewedBy" && Array.isArray(doc.submissions)) {
      doc.submissions = doc.submissions.map((s) => {
        const id = s.reviewedBy?._id || s.reviewedBy;
        const u = mockStore.User.find((x) => String(x._id) === String(id));
        return u ? { ...s, reviewedBy: { _id: u._id, id: String(u._id), name: u.name, email: u.email, avatar: u.avatar || "" } } : s;
      });
    }
  }
  return doc;
}

function mockMakeQuery(collectionName, resolver, isSingle = false) {
  const populates = [];
  let isLean = false;
  const query = {
    select: jest.fn().mockImplementation(() => query),
    sort: jest.fn().mockImplementation(() => query),
    limit: jest.fn().mockImplementation(() => query),
    lean: jest.fn().mockImplementation(() => {
      isLean = true;
      return query;
    }),
    populate: jest.fn().mockImplementation((field) => {
      populates.push(field);
      return query;
    }),
    then: (resolve, reject) => {
      Promise.resolve()
        .then(resolver)
        .then((res) => {
          if (!res) return resolve(res);
          const wrapItem = (item) => {
            const copy = mockClone(item);
            copy._id = item._id;
            const doc = isLean ? { ...copy, id: String(item._id) } : mockWrapDoc(collectionName, copy);
            populates.forEach((p) => mockPopulateDocFields(doc, p));
            return doc;
          };
          if (isSingle) return resolve(wrapItem(res));
          return resolve(res.map(wrapItem));
        }, reject);
    },
  };
  return query;
}

function mockMakeModel(collectionName, extra = {}) {
  function Model(raw = {}) {
    const data = {
      _id: new mockMongoose.Types.ObjectId(),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...raw,
    };
    if (collectionName === "Invitation") {
      if (!data.token) data.token = `inv-${new mockMongoose.Types.ObjectId().toString()}`;
      if (!data.status) data.status = "pending";
    }
    return mockWrapDoc(collectionName, data);
  }
  const model = Object.assign(Model, {
    find: jest.fn((filter = {}) =>
      mockMakeQuery(collectionName, () => mockStore[collectionName].filter((d) => mockMatchesFilter(d, filter)), false)
    ),
    findOne: jest.fn((filter = {}) =>
      mockMakeQuery(collectionName, () => mockStore[collectionName].find((d) => mockMatchesFilter(d, filter)) || null, true)
    ),
    findById: jest.fn((id) =>
      mockMakeQuery(collectionName, () => mockStore[collectionName].find((d) => String(d._id) === String(id)) || null, true)
    ),
    findByIdAndUpdate: jest.fn(async (id, update) => {
      const idx = mockStore[collectionName].findIndex((d) => String(d._id) === String(id));
      if (idx < 0) return null;
      mockStore[collectionName][idx] = { ...mockStore[collectionName][idx], ...update };
      return mockWrapDoc(collectionName, mockStore[collectionName][idx]);
    }),
    findOneAndUpdate: jest.fn(async (filter, update, opts = {}) => {
      let item = mockStore[collectionName].find((d) => mockMatchesFilter(d, filter));
      if (!item && opts.upsert) {
        item = { _id: new mockMongoose.Types.ObjectId(), ...filter, ...(update.$setOnInsert || {}), createdAt: new Date(), updatedAt: new Date() };
        mockStore[collectionName].push(item);
      }
      return item ? mockWrapDoc(collectionName, item) : null;
    }),
    updateOne: jest.fn(async (filter, update, opts = {}) => {
      const existing = mockStore[collectionName].find((d) => mockMatchesFilter(d, filter));
      if (existing) {
        if (update.$set) Object.assign(existing, update.$set);
        return { matchedCount: 1, modifiedCount: 1, upsertedCount: 0 };
      }
      if (opts.upsert) {
        const created = {
          _id: new mockMongoose.Types.ObjectId(),
          ...filter,
          ...(update.$setOnInsert || {}),
          ...(update.$set || {}),
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        mockStore[collectionName].push(created);
        return { matchedCount: 0, modifiedCount: 0, upsertedCount: 1 };
      }
      return { matchedCount: 0, modifiedCount: 0, upsertedCount: 0 };
    }),
    countDocuments: jest.fn(async (filter = {}) => mockStore[collectionName].filter((d) => mockMatchesFilter(d, filter)).length),
    create: jest.fn(async (payload) => {
      const createOne = (raw) => {
        const item = {
          _id: new mockMongoose.Types.ObjectId(),
          createdAt: new Date(),
          updatedAt: new Date(),
          ...raw,
        };
        if (collectionName === "Group" && !item.status) {
          item.status = "active";
          if (!Array.isArray(item.members)) item.members = [];
        }
        if (collectionName === "User" && item.isActive === undefined) {
          item.isActive = true;
        }
        if (collectionName === "Task") {
          const finished = item.status === "done" || item.status === "completed";
          if (finished) item.completedAt = item.completedAt || new Date();
          if (!Array.isArray(item.submissions)) item.submissions = [];
        }
        mockStore[collectionName].push(item);
        return mockWrapDoc(collectionName, item);
      };
      if (Array.isArray(payload)) return payload.map(createOne);
      return createOne(payload);
    }),
    populate: jest.fn(async (docs, opts) => {
      const list = Array.isArray(docs) ? docs : [docs];
      list.forEach((d) => mockPopulateDocFields(d, opts?.path || opts));
      return docs;
    }),
    deleteMany: jest.fn(async (filter = {}) => {
      const before = mockStore[collectionName].length;
      if (!filter || Object.keys(filter).length === 0) {
        mockStore[collectionName].length = 0;
        return { deletedCount: before };
      }
      const kept = mockStore[collectionName].filter((d) => !mockMatchesFilter(d, filter));
      mockStore[collectionName].splice(0, mockStore[collectionName].length, ...kept);
      return { deletedCount: before - kept.length };
    }),
    ...extra,
  });
  return model;
}

jest.mock("../src/config/db", () => jest.fn().mockResolvedValue(true));
jest.mock("../src/models/User", () => mockMakeModel("User"));
jest.mock("../src/models/Group", () => mockMakeModel("Group", { GROUP_CATEGORIES: ["Web Development", "Other"] }));
jest.mock("../src/models/Task", () => {
  const actual = jest.requireActual("../src/models/Task");
  return mockMakeModel("Task", {
    TASK_STATUSES: actual.TASK_STATUSES,
    TASK_PRIORITIES: actual.TASK_PRIORITIES,
    ACTIVE_TASK_STATUSES: actual.ACTIVE_TASK_STATUSES,
  });
});
jest.mock("../src/models/Meeting", () => mockMakeModel("Meeting"));
jest.mock("../src/models/Milestone", () => mockMakeModel("Milestone"));
jest.mock("../src/models/Message", () => mockMakeModel("Message"));
jest.mock("../src/models/ReviewRound", () => mockMakeModel("ReviewRound"));
jest.mock("../src/models/PeerReview", () => mockMakeModel("PeerReview"));
jest.mock("../src/models/Badge", () => mockMakeModel("Badge"));
jest.mock("../src/models/ActivityLog", () => mockMakeModel("ActivityLog"));
jest.mock("../src/models/Invitation", () => mockMakeModel("Invitation"));
jest.mock("../src/models/FileAsset", () => mockMakeModel("FileAsset"));

jest.mock("../src/services/notificationService", () => ({
  notifyUsers: jest.fn().mockResolvedValue([]),
}));
jest.mock("../src/services/socketService", () => ({
  emitToUser: jest.fn(),
  emitToGroup: jest.fn(),
}));
jest.mock("../src/services/emailTemplates", () => ({
  sendInvitationOtpEmail: jest.fn().mockResolvedValue({ sent: false, reason: "test" }),
}));
jest.mock("../src/services/groupFinalArchiveService", () => ({
  assembleAndPostFinalProjectZip: jest.fn().mockResolvedValue({}),
}));
jest.mock("../src/services/aiEngineClient", () => ({
  analyzeProjectPlan: jest.fn().mockResolvedValue({ ok: false, reason: "offline" }),
  analyzeCollaboration: jest.fn().mockResolvedValue({ ok: false, reason: "offline" }),
  analyzeTaskSubmission: jest.fn().mockResolvedValue({ ok: false, reason: "offline" }),
  health: jest.fn().mockResolvedValue({ ok: false, reason: "offline" }),
  AI_ENGINE_URL: "http://127.0.0.1:8000",
}));

const User = require("../src/models/User");
const Group = require("../src/models/Group");
const Task = require("../src/models/Task");
const ActivityLog = require("../src/models/ActivityLog");
const { seedDatabase, DEMO_PASSWORD } = require("../src/seed/seed");

const tokenFor = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role, email: user.email }, process.env.JWT_SECRET);

let server;
let baseUrl;

beforeAll((done) => {
  const app = require("../src/app");
  server = mockHttp.createServer(app);
  server.listen(0, () => {
    baseUrl = `http://127.0.0.1:${server.address().port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

beforeEach(() => {
  resetStore();
  jest.clearAllMocks();
});

function request(method, urlPath, body, token) {
  return new Promise((resolve, reject) => {
    const url = new URL(`${baseUrl}${urlPath}`);
    const req = mockHttp.request(
      url,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      },
      (res) => {
        let raw = "";
        res.on("data", (c) => (raw += c));
        res.on("end", () => {
          let json = null;
          try {
            json = JSON.parse(raw);
          } catch {}
          resolve({ status: res.statusCode, json });
        });
      }
    );
    req.on("error", reject);
    if (body !== undefined && body !== null) req.write(JSON.stringify(body));
    req.end();
  });
}

describe("Data Persistence & Non-Destructive Seeding", () => {
  test("(a) running seed twice does not duplicate demo users/groups/tasks and preserves custom records created between runs", async () => {
    await seedDatabase({ connect: false });

    expect(User.deleteMany).not.toHaveBeenCalled();
    expect(Group.deleteMany).not.toHaveBeenCalled();
    expect(Task.deleteMany).not.toHaveBeenCalled();

    const firstUserCount = mockStore.User.length;
    const firstGroupCount = mockStore.Group.length;
    const firstTaskCount = mockStore.Task.length;
    expect(firstUserCount).toBe(7);
    expect(firstGroupCount).toBe(2);
    expect(firstTaskCount).toBe(9);

    // Demo login password must still be properly bcrypt-hashed
    const guide = mockStore.User.find((u) => u.email === "meera.rao@teamsync.edu");
    expect(guide).toBeDefined();
    expect(await bcrypt.compare(DEMO_PASSWORD, guide.password)).toBe(true);

    // Create a custom group and task between seed runs
    const customGroup = await Group.create({
      name: "Team Horizon",
      project: "Campus Energy Optimizer",
      guide: guide._id,
      members: [mockStore.User[0]._id],
    });
    await Task.create({
      group: customGroup._id,
      title: "Build telemetry collector",
      assignee: mockStore.User[0]._id,
      createdBy: guide._id,
      status: "todo",
    });

    // Re-run seed
    await seedDatabase({ connect: false });

    expect(User.deleteMany).not.toHaveBeenCalled();
    expect(Group.deleteMany).not.toHaveBeenCalled();
    expect(Task.deleteMany).not.toHaveBeenCalled();

    expect(mockStore.User.length).toBe(firstUserCount);
    expect(mockStore.Group.length).toBe(firstGroupCount + 1);
    expect(mockStore.Task.length).toBe(firstTaskCount + 1);
    expect(mockStore.Group.some((g) => g.name === "Team Horizon")).toBe(true);
    expect(mockStore.Task.some((t) => t.title === "Build telemetry collector")).toBe(true);
  });

  test("(a2) destructive --reset requires SEED_CONFIRM=yes and refuses NODE_ENV=production", async () => {
    await seedDatabase({ connect: false });
    await expect(seedDatabase({ reset: true, confirmReset: false, connect: false })).rejects.toThrow(/SEED_CONFIRM=yes/);

    const prevEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";
    try {
      await expect(seedDatabase({ reset: true, confirmReset: true, connect: false })).rejects.toThrow(/NODE_ENV=production/);
    } finally {
      process.env.NODE_ENV = prevEnv;
    }

    await seedDatabase({ reset: true, confirmReset: true, connect: false });
    expect(User.deleteMany).toHaveBeenCalled();
    expect(mockStore.User.length).toBe(7);
  });

  test("(b) guide-created group and task via API survive re-running seed", async () => {
    await seedDatabase({ connect: false });
    const guide = mockStore.User.find((u) => u.email === "meera.rao@teamsync.edu");
    const student = mockStore.User.find((u) => u.email === "aisha.verma@teamsync.edu");
    const guideToken = tokenFor(guide);

    const createGroupRes = await request(
      "POST",
      "/api/groups",
      {
        name: "Team Solaris",
        project: "Solar Grid Forecasting",
        description: "Predict solar generation using weather telemetry",
        memberEmails: [student.email],
        autoGenerateTasks: false,
      },
      guideToken
    );
    expect(createGroupRes.status).toBe(201);
    const groupId = createGroupRes.json.data._id;

    const createTaskRes = await request(
      "POST",
      `/api/groups/${groupId}/tasks`,
      {
        title: "Implement forecast API endpoint",
        description: "Create Express route returning daily solar predictions",
      },
      guideToken
    );
    expect(createTaskRes.status).toBe(201);
    expect(ActivityLog.create).toHaveBeenCalledWith(
      expect.objectContaining({ action: "task.created", group: expect.anything() })
    );

    // Re-run seed
    await seedDatabase({ connect: false });

    const listGroupsRes = await request("GET", "/api/groups", null, guideToken);
    expect(listGroupsRes.status).toBe(200);
    expect(listGroupsRes.json.data.some((g) => String(g._id) === String(groupId) && g.name === "Team Solaris")).toBe(true);

    const listTasksRes = await request("GET", `/api/groups/${groupId}/tasks`, null, guideToken);
    expect(listTasksRes.status).toBe(200);
    expect(listTasksRes.json.data.some((t) => t.title === "Implement forecast API endpoint")).toBe(true);
  });

  test("(c) completed task retains status, completedAt, completedBy, ActivityLog and is returned by ?status=completed", async () => {
    await seedDatabase({ connect: false });
    const guide = mockStore.User.find((u) => u.email === "meera.rao@teamsync.edu");
    const student = mockStore.User.find((u) => u.email === "aisha.verma@teamsync.edu");
    const guideToken = tokenFor(guide);

    const nimbus = mockStore.Group.find((g) => g.name === "Team Nimbus");
    const createdTask = await Task.create({
      group: nimbus._id,
      title: "Finalize architecture diagram",
      assignee: student._id,
      createdBy: guide._id,
      status: "in_progress",
    });

    const completeRes = await request(
      "PATCH",
      `/api/groups/${nimbus._id}/tasks/${createdTask._id}`,
      { status: "completed" },
      guideToken
    );
    expect(completeRes.status).toBe(200);
    expect(completeRes.json.data.status).toBe("completed");
    expect(completeRes.json.data.completedAt).toBeTruthy();
    expect(String(completeRes.json.data.completedBy?._id || completeRes.json.data.completedBy)).toBe(String(student._id));

    expect(ActivityLog.create).toHaveBeenCalledWith(
      expect.objectContaining({ action: "task.completed", group: nimbus._id })
    );

    // Re-run seed
    await seedDatabase({ connect: false });

    // Both "completed" and seeded "done" tasks are returned when filtering ?status=completed
    const completedFilterRes = await request(
      "GET",
      `/api/groups/${nimbus._id}/tasks?status=completed`,
      null,
      guideToken
    );
    expect(completedFilterRes.status).toBe(200);
    const titles = completedFilterRes.json.data.map((t) => t.title);
    expect(titles).toContain("Finalize architecture diagram");
    expect(titles).toContain("Clean and augment the leaf dataset");
  });

  test("(d) student submits (with history) and guide approves -> survives seed re-run and stays visible to both student and guide", async () => {
    await seedDatabase({ connect: false });
    const guide = mockStore.User.find((u) => u.email === "meera.rao@teamsync.edu");
    const student = mockStore.User.find((u) => u.email === "aisha.verma@teamsync.edu");
    const guideToken = tokenFor(guide);
    const studentToken = tokenFor(student);

    const nimbus = mockStore.Group.find((g) => g.name === "Team Nimbus");
    const task = await Task.create({
      group: nimbus._id,
      title: "Build model inference service",
      description: "Implement REST endpoint for crop disease predictions",
      assignee: student._id,
      createdBy: guide._id,
      status: "todo",
    });

    // Attempt 1: student submits note -> guide requests changes
    const sub1 = await request(
      "POST",
      `/api/groups/${nimbus._id}/tasks/${task._id}/submit`,
      { note: "Initial draft inference handler" },
      studentToken
    );
    expect(sub1.status).toBe(201);
    expect(sub1.json.data.submissions).toHaveLength(1);

    const rev1 = await request(
      "POST",
      `/api/groups/${nimbus._id}/tasks/${task._id}/review`,
      { verdict: "changes_requested", feedback: "Add input validation" },
      guideToken
    );
    expect(rev1.status).toBe(200);
    expect(rev1.json.data.status).toBe("changes_requested");

    // Attempt 2: student resubmits -> guide approves & completes
    const sub2 = await request(
      "POST",
      `/api/groups/${nimbus._id}/tasks/${task._id}/submit`,
      { note: "Added validation and tests" },
      studentToken
    );
    expect(sub2.status).toBe(201);
    expect(sub2.json.data.submissions).toHaveLength(2);

    const rev2 = await request(
      "POST",
      `/api/groups/${nimbus._id}/tasks/${task._id}/review`,
      { verdict: "approved", feedback: "Looks great" },
      guideToken
    );
    expect(rev2.status).toBe(200);
    expect(rev2.json.data.status).toBe("completed");
    expect(rev2.json.data.completedAt).toBeTruthy();
    expect(String(rev2.json.data.completedBy?._id || rev2.json.data.completedBy)).toBe(String(student._id));

    // Re-run seed
    await seedDatabase({ connect: false });

    // Visible to student with full submission history & verification result
    const studentList = await request("GET", `/api/groups/${nimbus._id}/tasks?status=completed`, null, studentToken);
    expect(studentList.status).toBe(200);
    const studentTask = studentList.json.data.find((t) => String(t._id) === String(task._id));
    expect(studentTask).toBeDefined();
    expect(studentTask.status).toBe("completed");
    expect(studentTask.completedAt).toBeTruthy();
    expect(String(studentTask.completedBy?._id || studentTask.completedBy)).toBe(String(student._id));
    expect(studentTask.submissions).toHaveLength(2);
    expect(studentTask.submissions[0].verdict).toBe("changes_requested");
    expect(studentTask.submissions[1].verification.status).toBe("PASS");

    // Visible to guide as well
    const guideList = await request("GET", `/api/groups/${nimbus._id}/tasks?status=completed`, null, guideToken);
    expect(guideList.status).toBe(200);
    const guideTask = guideList.json.data.find((t) => String(t._id) === String(task._id));
    expect(guideTask).toBeDefined();
    expect(guideTask.status).toBe("completed");
    expect(guideTask.submissions).toHaveLength(2);
    expect(String(guideTask.completedBy?._id || guideTask.completedBy)).toBe(String(student._id));
  });

  test("(d) first student (leader) and other registered invitees must accept invitation before joining group", async () => {
    await seedDatabase({ connect: false });
    const guide = mockStore.User.find((u) => u.email === "meera.rao@teamsync.edu");
    const [firstStudent, secondStudent] = mockStore.User.filter((u) => u.role === "student");
    const guideToken = tokenFor(guide);
    const firstStudentToken = tokenFor(firstStudent);

    const createGroupRes = await request(
      "POST",
      "/api/groups",
      {
        name: "Team Vega",
        project: "Edge Telemetry Hub",
        description: "Collect and analyze IoT edge metrics in real time",
        memberEmails: [firstStudent.email, secondStudent.email],
        autoGenerateTasks: false,
      },
      guideToken
    );
    expect(createGroupRes.status).toBe(201);
    const createdGroup = createGroupRes.json.data;
    expect(createdGroup.leaderEmail).toBe(firstStudent.email);
    expect(createdGroup.leader).toBeUndefined();
    expect(createdGroup.members).toEqual([]);

    const storedInvites = mockStore.Invitation.filter((i) => String(i.group) === String(createdGroup._id));
    expect(storedInvites).toHaveLength(2);
    const firstInvite = storedInvites.find((i) => i.email === firstStudent.email);
    const secondInvite = storedInvites.find((i) => i.email === secondStudent.email);
    expect(firstInvite).toMatchObject({ role: "leader", status: "pending" });
    expect(secondInvite).toMatchObject({ role: "member", status: "pending" });

    // First student cannot access the group before accepting the invitation
    const blockedGet = await request("GET", `/api/groups/${createdGroup._id}`, null, firstStudentToken);
    expect(blockedGet.status).toBe(403);

    // First student accepts invitation -> joins members AND is promoted to Team Leader
    const acceptRes = await request("POST", `/api/invitations/${firstInvite.token}/accept`, {}, firstStudentToken);
    expect(acceptRes.status).toBe(200);
    expect(acceptRes.json.data.isLeader).toBe(true);

    const allowedGet = await request("GET", `/api/groups/${createdGroup._id}`, null, firstStudentToken);
    expect(allowedGet.status).toBe(200);
    expect(allowedGet.json.data.members.map((m) => String(m._id || m))).toEqual([String(firstStudent._id)]);
    expect(String(allowedGet.json.data.leader?._id || allowedGet.json.data.leader)).toBe(String(firstStudent._id));
  });
});
