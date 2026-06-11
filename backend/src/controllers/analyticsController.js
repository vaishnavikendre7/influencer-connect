const prisma = require('../prismaClient');

const getBusinessAnalytics = async (req, res) => {
  try {
    const businessId = req.user.id;
    const totalCampaigns = await prisma.campaign.count({ where: { businessId } });
    const totalApplications = await prisma.application.count({ where: { campaign: { businessId } } });
    const acceptedApplications = await prisma.application.count({ where: { campaign: { businessId }, status: "ACCEPTED" } });
    const rejectedApplications = await prisma.application.count({ where: { campaign: { businessId }, status: "REJECTED" } });
    const pendingApplications = await prisma.application.count({ where: { campaign: { businessId }, status: "PENDING" } });
    const totalAgreements = await prisma.agreement.count({ where: { businessId } });
    const signedAgreements = await prisma.agreement.count({ where: { businessId, status: "SIGNED" } });
    res.json({ totalCampaigns, totalApplications, acceptedApplications, rejectedApplications, pendingApplications, totalAgreements, signedAgreements });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getInfluencerAnalytics = async (req, res) => {
  try {
    const influencerId = req.user.id;
    const totalApplications = await prisma.application.count({ where: { influencerId } });
    const acceptedApplications = await prisma.application.count({ where: { influencerId, status: "ACCEPTED" } });
    const rejectedApplications = await prisma.application.count({ where: { influencerId, status: "REJECTED" } });
    const pendingApplications = await prisma.application.count({ where: { influencerId, status: "PENDING" } });
    const totalAgreements = await prisma.agreement.count({ where: { influencerId } });
    const signedAgreements = await prisma.agreement.count({ where: { influencerId, status: "SIGNED" } });
    res.json({ totalApplications, acceptedApplications, rejectedApplications, pendingApplications, totalAgreements, signedAgreements });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { getBusinessAnalytics, getInfluencerAnalytics };