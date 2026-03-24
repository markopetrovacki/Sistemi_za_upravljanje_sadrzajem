// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract AccessControl {


    mapping(address => uint8) public userRoles; // 0-kupac, 1-student, 2-admin
    mapping(uint256 => mapping(uint8 => bool)) public groupAccessToShow;
    mapping(address => mapping(uint256 => bool)) public hasTicket;
    mapping(address => mapping(uint256 => bool)) public specialApproval;
   
    mapping(uint256 => uint256) public ticketLimit;
    mapping(uint256 => uint256) public soldTickets;
    mapping(uint256 => bool) public emergencyAccess;


    // ------------------------ PODEŠAVANJA ------------------------

    function setTicketLimit(uint256 _showId, uint256 _limit) public {
        require(userRoles[msg.sender] == 2, "Only admin");
        ticketLimit[_showId] = _limit;
    }

    function setUserRole(address _user, uint8 _role) public {
        require(userRoles[msg.sender] == 2, "Only admin");
        userRoles[_user] = _role;
    }


    // ------------------------ OVLAŠĆENJE ZA PREDSTAVU ------------------------

    function grantAccessToShow(uint256 _showId, uint8 _role) public {
        require(userRoles[msg.sender] == 2, "Only admin can grant access");
        groupAccessToShow[_showId][_role] = true;
    }

    function revokeAccessFromShow(uint256 _showId, uint8 _role) public {
        require(userRoles[msg.sender] == 2, "Only admin can revoke access");
        groupAccessToShow[_showId][_role] = false;
    }

    function hasGroupAccessToShow(uint256 _showId, uint8 _role) public view returns (bool) {
        return groupAccessToShow[_showId][_role];
    }


    // ------------------------ KUPOVINA KARTE ------------------------

    function buyTicket(uint256 _showId) public {
        uint8 role = userRoles[msg.sender];

        require(groupAccessToShow[_showId][role], "Your group has no access to this show");
        require(!hasTicket[msg.sender][_showId], "Ticket already purchased");
        require(soldTickets[_showId] < ticketLimit[_showId], "No tickets available");

        hasTicket[msg.sender][_showId] = true;
        soldTickets[_showId] += 1;
    }

    function cancelTicket(uint256 _showId) public {
        require(hasTicket[msg.sender][_showId], "You do not have a ticket for this show");
        
        hasTicket[msg.sender][_showId] = false;
        
        // Smanjujemo broj prodatih karata samo ako je veći od 0 (safety check)
        if (soldTickets[_showId] > 0) {
            soldTickets[_showId] -= 1;
        }
    }


    // ------------------------ POSEBNO ODOBRENJE ------------------------

    function approveSpecialAccess(address _user, uint256 _showId) public {
        require(userRoles[msg.sender] == 2, "Only admin can approve special access");
        specialApproval[_user][_showId] = true;
    }

    function hasSpecialAccess(address _user, uint256 _showId) public view returns (bool) {
        return specialApproval[_user][_showId];
    }


}




