const asyncHandler = require('../utils/asyncHandler');
const TeamMember = require('../models/TeamMember');

const getTeam = asyncHandler(async (req, res) => {
  const team = await TeamMember.find().sort({ order: 1, createdAt: 1 });
  res.json(team);
});

const createTeamMember = asyncHandler(async (req, res) => {
  const member = await TeamMember.create(req.body);
  res.status(201).json(member);
});

const updateTeamMember = asyncHandler(async (req, res) => {
  const member = await TeamMember.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!member) {
    return res.status(404).json({ message: 'Team member not found' });
  }

  res.json(member);
});

const deleteTeamMember = asyncHandler(async (req, res) => {
  const member = await TeamMember.findByIdAndDelete(req.params.id);

  if (!member) {
    return res.status(404).json({ message: 'Team member not found' });
  }

  res.json({ message: 'Team member deleted' });
});

module.exports = { getTeam, createTeamMember, updateTeamMember, deleteTeamMember };
