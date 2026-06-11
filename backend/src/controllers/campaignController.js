const prisma = require('../prismaClient');

const createCampaign = async (req, res) => {
  try {
    const { title, description, budget, category, objective, targetAudience, influencerRequirements, minFollowers, maxFollowers, minEngagement, deliverables, postsRequired, reelsRequired, storiesRequired, startDate, endDate, applicationDeadline, paymentType, productDetails, guidelines, termsAndConditions } = req.body;
    const businessId = req.user.id;
    const campaign = await prisma.campaign.create({ data: { title, description, budget: parseFloat(budget), category, businessId, objective, targetAudience, influencerRequirements, minFollowers: parseInt(minFollowers) || null, maxFollowers: parseInt(maxFollowers) || null, minEngagement: parseFloat(minEngagement) || null, deliverables, postsRequired: parseInt(postsRequired) || null, reelsRequired: parseInt(reelsRequired) || null, storiesRequired: parseInt(storiesRequired) || null, startDate: startDate ? new Date(startDate) : null, endDate: endDate ? new Date(endDate) : null, applicationDeadline: applicationDeadline ? new Date(applicationDeadline) : null, paymentType, productDetails, guidelines, termsAndConditions } });
    res.status(201).json({ message: "Campaign created! ", campaign });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getMyCampaigns = async (req, res) => {
  try {
    const campaigns = await prisma.campaign.findMany({ where: { businessId: req.user.id } });
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const updateCampaign = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, budget, category, objective, targetAudience, influencerRequirements, minFollowers, maxFollowers, minEngagement, deliverables, postsRequired, reelsRequired, storiesRequired, startDate, endDate, applicationDeadline, paymentType, productDetails, guidelines, termsAndConditions } = req.body;
    const campaign = await prisma.campaign.update({ where: { id: parseInt(id) }, data: { title, description, budget: parseFloat(budget), category, objective, targetAudience, influencerRequirements, minFollowers: parseInt(minFollowers) || null, maxFollowers: parseInt(maxFollowers) || null, minEngagement: parseFloat(minEngagement) || null, deliverables, postsRequired: parseInt(postsRequired) || null, reelsRequired: parseInt(reelsRequired) || null, storiesRequired: parseInt(storiesRequired) || null, startDate: startDate ? new Date(startDate) : null, endDate: endDate ? new Date(endDate) : null, applicationDeadline: applicationDeadline ? new Date(applicationDeadline) : null, paymentType, productDetails, guidelines, termsAndConditions } });
    res.json({ message: "Campaign updated! ", campaign });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const deleteCampaign = async (req, res) => {
  try {
    await prisma.campaign.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "Campaign deleted! " });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { createCampaign, getMyCampaigns, updateCampaign, deleteCampaign };