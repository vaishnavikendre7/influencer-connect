const prisma = require('../prismaClient');

const createContract = async (req, res) => {
  try {
    const { campaignId, influencerId, title, deliverables, paymentAmount, paymentTerms, startDate, endDate, confidentiality, contentOwnership, cancellationPolicy, legalTerms } = req.body;
    const businessId = req.user.id;
    const contract = await prisma.contract.create({ data: { campaignId: parseInt(campaignId), businessId, influencerId: parseInt(influencerId), title, deliverables, paymentAmount: parseFloat(paymentAmount), paymentTerms, startDate: new Date(startDate), endDate: new Date(endDate), confidentiality, contentOwnership, cancellationPolicy, legalTerms, status: "SENT", businessSigned: true } });
    res.status(201).json({ message: "Contract created and sent! ", contract });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getMyContracts = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;
    const where = role === "BUSINESS" ? { businessId: userId } : { influencerId: userId };
    const contracts = await prisma.contract.findMany({ where, include: { campaign: true, business: { select: { name: true } }, influencer: { select: { name: true } } }, orderBy: { createdAt: "desc" } });
    res.json(contracts);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getContractById = async (req, res) => {
  try {
    const contract = await prisma.contract.findUnique({ where: { id: parseInt(req.params.id) }, include: { campaign: true, business: { select: { name: true, email: true } }, influencer: { select: { name: true, email: true } } } });
    res.json(contract);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const signContract = async (req, res) => {
  try {
    const { id } = req.params;
    const contract = await prisma.contract.update({ where: { id: parseInt(id) }, data: { influencerSigned: true, status: "SIGNED", signedAt: new Date() } });
    res.json({ message: "Contract signed successfully! ", contract });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { createContract, getMyContracts, getContractById, signContract };