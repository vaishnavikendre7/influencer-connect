const prisma = require('../prismaClient');

const getMyProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await prisma.influencerProfile.findUnique({ where: { userId } });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const createOrUpdateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { bio, category, instagramHandle, youtubeHandle, twitterHandle, facebookHandle, tiktokHandle, followersCount, avgReelViews, avgStoryViews, engagementRate, previousBrands, achievements, portfolio, location, languages } = req.body;
    const existing = await prisma.influencerProfile.findUnique({ where: { userId } });
    let profile;
    if (existing) {
      profile = await prisma.influencerProfile.update({ where: { userId }, data: { bio, category, instagramHandle, youtubeHandle, twitterHandle, facebookHandle, tiktokHandle, followersCount: parseInt(followersCount) || null, avgReelViews: parseInt(avgReelViews) || null, avgStoryViews: parseInt(avgStoryViews) || null, engagementRate: parseFloat(engagementRate) || null, previousBrands, achievements, portfolio, location, languages } });
    } else {
      profile = await prisma.influencerProfile.create({ data: { userId, bio, category, instagramHandle, youtubeHandle, twitterHandle, facebookHandle, tiktokHandle, followersCount: parseInt(followersCount) || null, avgReelViews: parseInt(avgReelViews) || null, avgStoryViews: parseInt(avgStoryViews) || null, engagementRate: parseFloat(engagementRate) || null, previousBrands, achievements, portfolio, location, languages } });
    }
    res.json({ message: "Profile saved! ", profile });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getInfluencerProfileById = async (req, res) => {
  try {
    const { userId } = req.params;
    const profile = await prisma.influencerProfile.findUnique({ where: { userId: parseInt(userId) }, include: { user: { select: { name: true, email: true } } } });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getAllInfluencers = async (req, res) => {
  try {
    const profiles = await prisma.influencerProfile.findMany({ include: { user: { select: { name: true, email: true } } } });
    res.json(profiles);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { getMyProfile, createOrUpdateProfile, getInfluencerProfileById, getAllInfluencers };