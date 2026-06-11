const prisma = require('../prismaClient');

const createPayment = async (req, res) => {
  try {
    const { campaignId, influencerId, amount, type, note } = req.body;
    const businessId = req.user.id;
    const payment = await prisma.payment.create({ data: { campaignId: parseInt(campaignId), businessId, influencerId: parseInt(influencerId), amount: parseFloat(amount), type, note, status: "RELEASED", paidAt: new Date() } });
    res.status(201).json({ message: type + " payment released!", payment });
  } catch (error) { res.status(500).json({ message: "Something went wrong", error: error.message }); }
};

const getPayments = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;
    const where = role === "BUSINESS" ? { businessId: userId } : { influencerId: userId };
    const payments = await prisma.payment.findMany({ where, include: { campaign: true, business: { select: { name: true } }, influencer: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
    res.json(payments);
  } catch (error) { res.status(500).json({ message: "Something went wrong", error: error.message }); }
};

const getCampaignPayments = async (req, res) => {
  try {
    const { campaignId } = req.params;
    const payments = await prisma.payment.findMany({ where: { campaignId: parseInt(campaignId) }, include: { influencer: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
    res.json(payments);
  } catch (error) { res.status(500).json({ message: "Something went wrong", error: error.message }); }
};

module.exports = { createPayment, getPayments, getCampaignPayments };