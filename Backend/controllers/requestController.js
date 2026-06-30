import Request from "../models/Request.js";

// =========================
// Send Request
// =========================
export const sendRequest = async (req, res) => {
  try {
    const { sender, receiver } = req.body;

    const request = new Request({
      sender,
      receiver,
    });

    await request.save();

    res.status(201).json({ message: "Request sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// =========================
// Incoming Requests
// Receiver sees Sender's email only if Accepted
// =========================
export const getIncomingRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    const requests = await Request.find({ receiver: userId })
      .populate(
        "sender",
        "name email location skillsOffered skillsWanted"
      );

    const formattedRequests = requests.map((request) => ({
      _id: request._id,
      status: request.status,
      createdAt: request.createdAt,
      sender: {
        _id: request.sender._id,
        name: request.sender.name,
        location: request.sender.location,
        skillsOffered: request.sender.skillsOffered,
        skillsWanted: request.sender.skillsWanted,
        email:
          request.status === "Accepted"
            ? request.sender.email
            : null,
      },
    }));

    res.status(200).json(formattedRequests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// =========================
// Sent Requests
// Sender sees Receiver's email only if Accepted
// =========================
export const getSentRequests = async (req, res) => {
  try {
    const { userId } = req.params;

    const requests = await Request.find({ sender: userId })
      .populate(
        "receiver",
        "name email location skillsOffered skillsWanted"
      );

    const formattedRequests = requests.map((request) => ({
      _id: request._id,
      status: request.status,
      createdAt: request.createdAt,
      receiver: {
        _id: request.receiver._id,
        name: request.receiver.name,
        location: request.receiver.location,
        skillsOffered: request.receiver.skillsOffered,
        skillsWanted: request.receiver.skillsWanted,
        email:
          request.status === "Accepted"
            ? request.receiver.email
            : null,
      },
    }));

    res.status(200).json(formattedRequests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// =========================
// Accept / Reject Request
// =========================
export const updateRequestStatus = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;

    const request = await Request.findByIdAndUpdate(
      requestId,
      { status },
      { new: true }
    )
      .populate(
        "sender",
        "name email location skillsOffered skillsWanted"
      )
      .populate(
        "receiver",
        "name email location skillsOffered skillsWanted"
      );

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    res.status(200).json({
      message: "Request updated successfully",
      request,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};