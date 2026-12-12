/* Non-destructive, idempotent database seeder.
 * Default (`npm run seed`): upserts demo users by email and creates demo
 * groups/tasks/milestones/meetings/messages/reviews only if missing.
 * Destructive reset (`npm run seed:reset`): requires `--reset` AND
 * `SEED_CONFIRM=yes`, and refuses to run when `NODE_ENV=production`.
 */
require("../config/env");
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");
const Group = require("../models/Group");
const Task = require("../models/Task");
const Meeting = require("../models/Meeting");
const Milestone = require("../models/Milestone");
const Message = require("../models/Message");
const ReviewRound = require("../models/ReviewRound");
const PeerReview = require("../models/PeerReview");
const { recomputeBadges } = require("../services/badgeService");

const DAY = 86400000;
const inDays = (d) => new Date(Date.now() + d * DAY);

const DEMO_PASSWORD = "Password123";

const DEMO_USERS = [
  { name: "Aisha Verma", email: "aisha.verma@teamsync.edu", role: "student", dept: "CSE", color: "#5B5FEF", isVerified: true },
  { name: "Rohan Mehta", email: "rohan.mehta@teamsync.edu", role: "student", dept: "CSE", color: "#23C486", isVerified: true },
  { name: "Priya Nair", email: "priya.nair@teamsync.edu", role: "student", dept: "IT", color: "#F2A93B", isVerified: true },
  { name: "Karthik Iyer", email: "karthik.iyer@teamsync.edu", role: "student", dept: "CSE", color: "#EF5B5B", isVerified: true },
  { name: "Sneha Reddy", email: "sneha.reddy@teamsync.edu", role: "student", dept: "ECE", color: "#8B5CF6", isVerified: true },
  { name: "Dev Kulkarni", email: "dev.kulkarni@teamsync.edu", role: "student", dept: "IT", color: "#0EA5E9", isVerified: true },
  { name: "Dr. Meera Rao", email: "meera.rao@teamsync.edu", role: "guide", dept: "CSE", color: "#4347C4", isVerified: true },
];

async function upsertDemoUser(spec, passwordHash) {
  const email = spec.email.toLowerCase();
  await User.updateOne(
    { email },
    {
      $setOnInsert: {
        ...spec,
        email,
        password: passwordHash,
        isActive: true,
      },
    },
    { upsert: true }
  );
  return User.findOne({ email });
}

async function findOrCreateGroup(spec) {
  const existing = await Group.findOne({ name: spec.name, guide: spec.guide });
  if (existing) return existing;
  return Group.create(spec);
}

async function createTaskIfMissing(spec) {
  const existing = await Task.findOne({ group: spec.group, title: spec.title });
  if (existing) return existing;
  return Task.create(spec);
}

async function createMilestoneIfMissing(spec) {
  const existing = await Milestone.findOne({ group: spec.group, title: spec.title });
  if (existing) return existing;
  return Milestone.create(spec);
}

async function createMeetingIfMissing(spec) {
  const existing = await Meeting.findOne({ group: spec.group, title: spec.title });
  if (existing) return existing;
  return Meeting.create(spec);
}

async function seedDatabase({
  reset = false,
  confirmReset = process.env.SEED_CONFIRM === "yes",
  connect = true,
} = {}) {
  if (reset) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Refusing destructive seed --reset when NODE_ENV=production.");
    }
    if (!confirmReset) {
      throw new Error("Destructive seed --reset requires SEED_CONFIRM=yes.");
    }
  }

  if (connect) {
    await connectDB();
  }

  if (reset) {
    await Promise.all(
      [User, Group, Task, Meeting, Milestone, Message, ReviewRound, PeerReview].map((M) => M.deleteMany({}))
    );
  }

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const seededUsers = [];
  for (const spec of DEMO_USERS) {
    // eslint-disable-next-line no-await-in-loop
    seededUsers.push(await upsertDemoUser(spec, passwordHash));
  }
  const [aisha, rohan, priya, karthik, sneha, dev, meera] = seededUsers;

  const nimbus = await findOrCreateGroup({
    name: "Team Nimbus",
    project: "AI-Based Crop Disease Detection",
    guide: meera._id,
    leader: aisha._id,
    members: [aisha._id, rohan._id, priya._id, karthik._id],
    collaborationScore: 82,
    progress: 64,
    inviteCode: "NIMBUS01",
  });
  const vortex = await findOrCreateGroup({
    name: "Team Vortex",
    project: "Smart Campus Energy Monitor",
    guide: meera._id,
    leader: sneha._id,
    members: [sneha._id, dev._id, rohan._id],
    collaborationScore: 41,
    progress: 28,
    inviteCode: "VORTEX01",
  });

  const demoTasks = [
    { group: nimbus._id, title: "Clean and augment the leaf dataset", assignee: karthik._id, status: "done", priority: "high", due: inDays(-3), estimate: 6, tags: ["data"], completedAt: inDays(-4), completedBy: karthik._id },
    { group: nimbus._id, title: "Baseline CNN training run", assignee: aisha._id, status: "in_progress", priority: "high", due: inDays(2), estimate: 10, tags: ["model"] },
    { group: nimbus._id, title: "Label leaf-blight samples", assignee: priya._id, status: "in_progress", priority: "medium", due: inDays(4), estimate: 8, tags: ["data"] },
    { group: nimbus._id, title: "Write literature review section", assignee: aisha._id, status: "todo", priority: "medium", due: inDays(6), estimate: 5, tags: ["report"] },
    { group: nimbus._id, title: "Set up inference API", assignee: rohan._id, status: "todo", priority: "high", due: inDays(5), estimate: 7, tags: ["backend"] },
    { group: nimbus._id, title: "Design result dashboard mockups", assignee: priya._id, status: "review", priority: "low", due: inDays(1), estimate: 4, tags: ["design"] },
    { group: vortex._id, title: "Wire up the sensor REST API", assignee: dev._id, status: "todo", priority: "high", due: inDays(-4), estimate: 9, tags: ["hardware"] },
    { group: vortex._id, title: "Energy usage dashboard layout", assignee: sneha._id, status: "in_progress", priority: "medium", due: inDays(3), estimate: 6, tags: ["design"] },
    { group: vortex._id, title: "Order replacement hardware kit", assignee: rohan._id, status: "backlog", priority: "high", due: inDays(-1), estimate: 1, tags: ["hardware"] },
  ];
  for (const t of demoTasks) {
    // eslint-disable-next-line no-await-in-loop
    await createTaskIfMissing(t);
  }

  const demoMilestones = [
    { group: nimbus._id, title: "Dataset finalised", due: inDays(-6), status: "done" },
    { group: nimbus._id, title: "Model v1 demo", due: inDays(5), status: "pending" },
    { group: vortex._id, title: "Hardware integration", due: inDays(-2), status: "missed" },
    { group: vortex._id, title: "Mid-term review", due: inDays(10), status: "pending" },
  ];
  for (const m of demoMilestones) {
    // eslint-disable-next-line no-await-in-loop
    await createMilestoneIfMissing(m);
  }

  const demoMeetings = [
    {
      group: nimbus._id,
      title: "Model training split & sprint sync",
      when: inDays(-1),
      durationMins: 45,
      attendees: [aisha._id, rohan._id, priya._id, karthik._id],
      status: "completed",
      createdBy: aisha._id,
      agenda: ["Review preprocessing notebook", "Divide model training tasks"],
      notes:
        "Karthik confirmed the agri-dept dataset landed and is cleaned. Aisha will own the baseline CNN run and share metrics by Thursday. Priya is labeling leaf-blight samples but flagged that 400 images are blurry and may need re-capture. Rohan is blocked on the inference API until the checkpoint format is decided. The team agreed to keep Thursday as demo day.",
    },
    { group: nimbus._id, title: "Mid-sprint demo dry run", when: inDays(2), durationMins: 30, attendees: [aisha._id, rohan._id], status: "scheduled", createdBy: aisha._id, agenda: ["Demo script", "Metrics review"] },
    { group: vortex._id, title: "Hardware unblock call", when: inDays(1), durationMins: 30, attendees: [sneha._id, dev._id], status: "scheduled", createdBy: sneha._id },
  ];
  for (const mt of demoMeetings) {
    // eslint-disable-next-line no-await-in-loop
    await createMeetingIfMissing(mt);
  }

  if ((await Message.countDocuments({ group: nimbus._id })) === 0) {
    await Message.create([
      { group: nimbus._id, sender: aisha._id, text: "Pushed the preprocessing notebook, can someone review?" },
      { group: nimbus._id, sender: rohan._id, text: "On it — checking the augmentation pipeline now." },
      { group: nimbus._id, sender: karthik._id, text: "Dataset from the agri-dept finally came through 🎉" },
      { group: nimbus._id, sender: priya._id, text: "Nice! I'll start labeling the leaf-blight samples tonight." },
    ]);
  }
  if ((await Message.countDocuments({ group: vortex._id })) === 0) {
    await Message.create([
      { group: vortex._id, sender: sneha._id, text: "Has anyone wired up the sensor API yet?" },
      { group: vortex._id, sender: dev._id, text: "Not yet, still blocked waiting on the hardware kit." },
    ]);
  }

  let round = await ReviewRound.findOne({ group: nimbus._id, title: "Sprint 2 peer review" });
  if (!round) {
    round = await ReviewRound.create({ group: nimbus._id, title: "Sprint 2 peer review", closesAt: inDays(3) });
  }

  const demoReviews = [
    { round: round._id, group: nimbus._id, reviewer: aisha._id, reviewee: rohan._id, scores: { contribution: 5, communication: 4, reliability: 5, helpfulness: 5 }, comment: "Always unblocks the team fast." },
    { round: round._id, group: nimbus._id, reviewer: rohan._id, reviewee: aisha._id, scores: { contribution: 5, communication: 5, reliability: 4, helpfulness: 4 } },
    { round: round._id, group: nimbus._id, reviewer: priya._id, reviewee: karthik._id, scores: { contribution: 4, communication: 3, reliability: 4, helpfulness: 4 } },
  ];
  for (const pr of demoReviews) {
    // eslint-disable-next-line no-await-in-loop
    const exists = await PeerReview.findOne({ round: pr.round, reviewer: pr.reviewer, reviewee: pr.reviewee });
    if (!exists) {
      // eslint-disable-next-line no-await-in-loop
      await PeerReview.create(pr);
    }
  }

  await recomputeBadges(nimbus);
  return { users: seededUsers, groups: [nimbus, vortex] };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const reset = args.includes("--reset");
  seedDatabase({ reset, confirmReset: process.env.SEED_CONFIRM === "yes" })
    .then(async () => {
      // eslint-disable-next-line no-console
      console.log("Seed complete. Login with any seeded email / password: Password123");
      await mongoose.disconnect();
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}

module.exports = { seedDatabase, DEMO_USERS, DEMO_PASSWORD };
