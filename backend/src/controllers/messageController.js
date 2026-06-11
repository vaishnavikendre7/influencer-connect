const prisma = require('../prismaClient');

const sendMessage = async (req, res) => {
  try {
    const { receiverId, content } = req.body;
    const senderId = req.user.id;
    const message = await prisma.message.create({ data: { senderId, receiverId: parseInt(receiverId), content } });
    res.status(201).json({ message: "Message sent! ", data: message });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const { otherUserId } = req.params;
    const myId = req.user.id;
    const messages = await prisma.message.findMany({ where: { OR: [{ senderId: myId, receiverId: parseInt(otherUserId) }, { senderId: parseInt(otherUserId), receiverId: myId }] }, include: { sender: { select: { name: true } }, receiver: { select: { name: true } } }, orderBy: { createdAt: "asc" } });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

const getConversations = async (req, res) => {
  try {
    const myId = req.user.id;
    const messages = await prisma.message.findMany({ where: { OR: [{ senderId: myId }, { receiverId: myId }] }, include: { sender: { select: { id: true, name: true } }, receiver: { select: { id: true, name: true } } }, orderBy: { createdAt: "desc" } });
    const conversations = [];
    const seen = new Set();
    messages.forEach((msg) => {
      const otherId = msg.senderId === myId ? msg.receiverId : msg.senderId;
      const otherName = msg.senderId === myId ? msg.receiver.name : msg.sender.name;
      if (!seen.has(otherId)) { seen.add(otherId); conversations.push({ userId: otherId, name: otherName, lastMessage: msg.content }); }
    });
    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};

module.exports = { sendMessage, getMessages, getConversations };