// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/// @title ProcurementOrder
/// @notice Escrow-based order management system
contract ProcurementOrder {

    IERC20 public paymentToken;

    enum OrderStatus { Created, Paid, Delivered, Completed, Cancelled }

    struct Order {
        uint256 id;
        address buyer;
        address seller;
        uint256 amount; // Amount in AGRO tokens
        string productDetails;
        OrderStatus status;
    }

    uint256 public nextOrderId;
    mapping(uint256 => Order) public orders;

    event OrderCreated(uint256 indexed orderId, address indexed buyer, address indexed seller, uint256 amount);
    event OrderPaid(uint256 indexed orderId);
    event OrderDelivered(uint256 indexed orderId);
    event OrderCompleted(uint256 indexed orderId);
    event OrderCancelled(uint256 indexed orderId);

    constructor(address _paymentToken) {
        paymentToken = IERC20(_paymentToken);
    }

    /// @notice Create a new procurement order
    function createOrder(address _seller, uint256 _amount, string memory _details) external {
        require(_seller != address(0), "Invalid seller address");
        require(_amount > 0, "Amount must be greater than 0");

        orders[nextOrderId] = Order({
            id: nextOrderId,
            buyer: msg.sender,
            seller: _seller,
            amount: _amount,
            productDetails: _details,
            status: OrderStatus.Created
        });

        emit OrderCreated(nextOrderId, msg.sender, _seller, _amount);
        nextOrderId++;
    }

    /// @notice Buyer deposits funds into escrow
    function payOrder(uint256 _orderId) external {
        Order storage order = orders[_orderId];
        require(msg.sender == order.buyer, "Only buyer can pay");
        require(order.status == OrderStatus.Created, "Order not in Created state");

        // Transfer tokens from buyer to this contract
        require(paymentToken.transferFrom(msg.sender, address(this), order.amount), "Payment failed");
        
        order.status = OrderStatus.Paid;
        emit OrderPaid(_orderId);
    }

    /// @notice Seller confirms delivery
    function confirmDelivery(uint256 _orderId) external {
        Order storage order = orders[_orderId];
        require(msg.sender == order.seller, "Only seller can confirm delivery");
        require(order.status == OrderStatus.Paid, "Order must be Paid first");

        order.status = OrderStatus.Delivered;
        emit OrderDelivered(_orderId);
    }

    /// @notice Buyer accepts delivery and releases funds
    function completeOrder(uint256 _orderId) external {
        Order storage order = orders[_orderId];
        require(msg.sender == order.buyer, "Only buyer can complete order");
        require(order.status == OrderStatus.Delivered, "Order not Delivered yet");

        order.status = OrderStatus.Completed;
        // Release funds to seller
        require(paymentToken.transfer(order.seller, order.amount), "Transfer to seller failed");
        
        emit OrderCompleted(_orderId);
    }

    /// @notice Cancel order (refund buyer if paid)
    function cancelOrder(uint256 _orderId) external {
        Order storage order = orders[_orderId];
        require(msg.sender == order.buyer || msg.sender == order.seller, "Only parties can cancel");
        require(order.status == OrderStatus.Created || order.status == OrderStatus.Paid, "Cannot cancel in current state");

        OrderStatus prevStatus = order.status;
        order.status = OrderStatus.Cancelled;

        if (prevStatus == OrderStatus.Paid) {
            // Refund buyer
            require(paymentToken.transfer(order.buyer, order.amount), "Refund failed");
        }

        emit OrderCancelled(_orderId);
    }
}
