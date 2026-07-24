const express = require('express');
const verifyJWT = require('../middleware/auth');
const { getTeam, createTeamMember, updateTeamMember, deleteTeamMember } = require('../controllers/teamController');

const router = express.Router();

router.get('/', getTeam);
router.post('/', verifyJWT, createTeamMember);
router.put('/:id', verifyJWT, updateTeamMember);
router.delete('/:id', verifyJWT, deleteTeamMember);

module.exports = router;
