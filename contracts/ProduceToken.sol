// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/// @title ProduceToken
/// @notice ERC20 token for agricultural payments within the AgriChain ecosystem
/// @dev Extends ERC20 and Ownable for basic token standard and access control
contract ProduceToken is ERC20, Ownable {
    
    /// @notice Constructor sets the token name and symbol
    /// @dev Minting initial supply could be added here if needed, currently owner can mint
    constructor() ERC20("ProduceToken", "AGRO") Ownable(msg.sender) {}

    /// @notice Mint new tokens to a specific address
    /// @dev Only the contract owner can call this function (e.g., the government or central authority)
    /// @param to The address to receive the minted tokens
    /// @param amount The amount of tokens to mint (in wei)
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
