const prisma = require('../prismaClient');

const createAgreement = async (req, res) => {
  try {
    const { title, content, campaignId, influencerId } = req.body;
    const businessId = req.user.id;
    const agreement = await prisma.agreement.create({
      data: { title, content, campaignId: parseInt(campaignId), businessId, influencerId: parseInt(influencerId) }
    });
    res.status(201).json({ message: "Agreement created! ", agreement });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getMyAgreements = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;
    const where = role === "BUSINESS" ? { businessId: userId } : { influencerId: userId };
    const agreements = await prisma.agreement.findMany({
      where,
      include: { campaign: true, business: { select: { name: true } }, influencer: { select: { name: true } } }
    });
    res.json(agreements);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const signAgreement = async (req, res) => {
  try {
    const { id } = req.params;
    const agreement = await prisma.agreement.update({
      where: { id: parseInt(id) },
      data: { status: "SIGNED" }
    });
    res.json({ message: "Agreement signed! ", agreement });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getAgreementById = async (req, res) => {
  try {
    const { id } = req.params;
    const agreement = await prisma.agreement.findUnique({
      where: { id: parseInt(id) },
      include: { campaign: true, business: { select: { name: true } }, influencer: { select: { name: true } } }
    });
    res.json(agreement);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { createAgreement, getMyAgreements, signAgreement, getAgreementById };