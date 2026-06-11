const prisma = require('../prismaClient');

// GET ALL OPEN CAMPAIGNS (for influencers to browse)
const getAllCampaigns = async (req, res) => {
  try {
    const campaigns = await prisma.campaign.findMany({
      where: { status: 'OPEN' },
      include: { business: { select: { name: true } } }
    });
    res.json(campaigns);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

// APPLY TO CAMPAIGN
const applyToCampaign = async (req, res) => {
  try {
    const { campaignId, message } = req.body;
    const influencerId = req.user.id;

    // Check if already applied
    const existing = await prisma.application.findFirst({
      where: { campaignId: parseInt(campaignId), influencerId }
    });

    if (existing) {
      return res.status(400).json({ message: 'You have already applied to this campaign' });
    }

    const application = await prisma.application.create({
      data: { campaignId: parseInt(campaignId), influencerId, message }
    });

    res.status(201).json({ message: 'Application submitted! ✅', application });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

// GET MY APPLICATIONS (for influencer)
const getMyApplications = async (req, res) => {
  try {
    const influencerId = req.user.id;
    const applications = await prisma.application.findMany({
      where: { influencerId },
      include: { campaign: true }
    });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

// GET APPLICANTS FOR A CAMPAIGN (for business)
const getCampaignApplicants = async (req, res) => {
  try {
    const { campaignId } = req.params;
    const applications = await prisma.application.findMany({
      where: { campaignId: parseInt(campaignId) },
      include: { influencer: { select: { name: true, email: true } } }
    });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

// ACCEPT OR REJECT APPLICATION (for business)
const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await prisma.application.update({
      where: { id: parseInt(id) },
      data: { status }
    });

    res.json({ message: `Application ${status}! ✅`, application });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong', error: error.message });
  }
};

module.exports = { getAllCampaigns, applyToCampaign, getMyApplications, getCampaignApplicants, updateApplicationStatus };