const prisma = require('../prismaClient');

const STAGES = ["APPLICATION_SUBMITTED","APPLICATION_ACCEPTED","AGREEMENT_SENT","AGREEMENT_ACCEPTED","ADVANCE_PAYMENT_RELEASED","WORK_STARTED","CONTENT_SUBMITTED","CONTENT_APPROVED","FINAL_PAYMENT_RELEASED","CAMPAIGN_COMPLETED"];

const initProgress = async (req, res) => {
  try {
    const { campaignId, influencerId } = req.body;
    const existing = await prisma.campaignProgress.findFirst({ where: { campaignId: parseInt(campaignId), influencerId: parseInt(influencerId) } });
    if (existing) return res.status(400).json({ message: "Progress already exists" });
    const stages = await Promise.all(STAGES.map((stage, i) => prisma.campaignProgress.create({ data: { campaignId: parseInt(campaignId), influencerId: parseInt(influencerId), stage, status: i === 0 ? "COMPLETED" : "PENDING" } })));
    res.status(201).json({ message: "Progress initialized!", stages });
  } catch (error) { res.status(500).json({ message: "Something went wrong", error: error.message }); }
};

const getProgress = async (req, res) => {
  try {
    const { campaignId, influencerId } = req.params;
    const progress = await prisma.campaignProgress.findMany({ where: { campaignId: parseInt(campaignId), influencerId: parseInt(influencerId) }, orderBy: { id: "asc" } });
    res.json(progress);
  } catch (error) { res.status(500).json({ message: "Something went wrong", error: error.message }); }
};

const updateStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, note } = req.body;
    const stage = await prisma.campaignProgress.update({ where: { id: parseInt(id) }, data: { status, note, completedAt: status === "COMPLETED" ? new Date() : null } });
    res.json({ message: "Stage updated!", stage });
  } catch (error) { res.status(500).json({ message: "Something went wrong", error: error.message }); }
};

module.exports = { initProgress, getProgress, updateStage };