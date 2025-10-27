// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Mock Private Grade System (for Sepolia testing)
/// @notice A simplified version without FHE precompiles for demonstration on standard EVM networks
/// @dev This mock version uses regular uint32 instead of euint32 for compatibility with Sepolia
contract MockPrivateGradeSystem {
    // Mapping from student address to their score
    // Note: In production FHE version, this would be euint32 (encrypted)
    mapping(address => uint32) private studentScores;

    // Mapping of authorized teachers
    mapping(address => bool) public authorizedTeachers;

    // Contract owner (can add/remove teachers)
    address public owner;

    // Events
    event TeacherAuthorized(address indexed teacher);
    event TeacherDeauthorized(address indexed teacher);
    event ScoreSubmitted(address indexed student, address indexed teacher);
    event ScoreUpdated(address indexed student, address indexed teacher);

    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }

    modifier onlyAuthorizedTeacher() {
        require(authorizedTeachers[msg.sender], "Only authorized teachers can submit scores");
        _;
    }

    modifier onlyStudent(address student) {
        require(msg.sender == student, "Only the student can access their own score");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedTeachers[msg.sender] = true; // Owner is initially an authorized teacher
    }

    /// @notice Authorize a teacher to submit scores
    /// @param teacher Address of the teacher to authorize
    function authorizeTeacher(address teacher) external onlyOwner {
        require(teacher != address(0), "Invalid teacher address");
        authorizedTeachers[teacher] = true;
        emit TeacherAuthorized(teacher);
    }

    /// @notice Authorize you as a teacher to submit scores
    // just for test
    function authorizeYouAsTeacher() external {
        authorizedTeachers[msg.sender] = true;
        emit TeacherAuthorized(msg.sender);
    }

    /// @notice Deauthorize a teacher
    /// @param teacher Address of the teacher to deauthorize
    function deauthorizeTeacher(address teacher) external onlyOwner {
        authorizedTeachers[teacher] = false;
        emit TeacherDeauthorized(teacher);
    }

    /// @notice Submit a score for a student (Mock version - accepts encrypted data but stores as uint32)
    /// @param student Address of the student
    /// @param encryptedScore The "encrypted" score (actually just a uint32 in bytes32 format for this mock)
    /// @param inputProof Proof for the encrypted input (ignored in mock version)
    function submitScore(
        address student,
        bytes32 encryptedScore,
        bytes calldata inputProof
    ) external onlyAuthorizedTeacher {
        require(student != address(0), "Invalid student address");

        // In mock version, we simply extract the uint32 from the bytes32
        // Real FHE version would call: FHE.fromExternal(encryptedScore, inputProof)
        uint32 score = uint32(uint256(encryptedScore));

        // Store the score
        studentScores[student] = score;

        emit ScoreSubmitted(student, msg.sender);
    }

    /// @notice Get score for a student (only the student themselves can call this)
    /// @param student Address of the student
    /// @return The score as bytes32 (to match FHE interface)
    function getStudentScore(address student) external view onlyStudent(student) returns (bytes32) {
        // Return as bytes32 to match the FHE version interface
        return bytes32(uint256(studentScores[student]));
    }

    /// @notice Grant access to view score (mock version - no-op since we don't have FHE permissions)
    /// @param user Address to grant access to
    function grantAccess(address user) external {
        // In mock version, this is a no-op
        // Real FHE version would call: FHE.allow(studentScores[msg.sender], user)
    }

    /// @notice Helper function to get raw score (for testing/debugging)
    /// @param student Address of the student
    /// @return The raw uint32 score
    function getRawScore(address student) external view onlyStudent(student) returns (uint32) {
        return studentScores[student];
    }
}
