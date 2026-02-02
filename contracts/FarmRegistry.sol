// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title FarmRegistry
/// @notice Registry for farms and their certifications
contract FarmRegistry {

    struct Farm {
        string name;
        string location;
        string certification;
        bool active;
    }

    mapping(address => Farm) public farms;

    event FarmRegistered(address indexed farmAddress, string name);
    event CertificationUpdated(address indexed farmAddress, string certification);

    /// @notice Register a new farm
    /// @param _name Name of the farm
    /// @param _location Physical location of the farm
    /// @param _certification Initial certification status
    function registerFarm(
        string memory _name,
        string memory _location,
        string memory _certification
    ) external {
        require(!farms[msg.sender].active, "Farm already registered");
        farms[msg.sender] = Farm(_name, _location, _certification, true);
        emit FarmRegistered(msg.sender, _name);
    }

    /// @notice Update the certification of a registered farm
    /// @param _certification New certification string
    function updateCertification(string memory _certification) external {
        require(farms[msg.sender].active, "Farm not registered");
        farms[msg.sender].certification = _certification;
        emit CertificationUpdated(msg.sender, _certification);
    }
    
    /// @notice Check if a farm is registered
    function isFarm(address _farm) external view returns (bool) {
        return farms[_farm].active;
    }
}
