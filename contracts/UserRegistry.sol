// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract UserRegistry {
    struct User {
        string username;
        address account;
    }

    // mapping внутри контракта
    mapping(address => User) private users;
    mapping(address => bool) public isRegistered;

    // событие
    event UserRegistered(address indexed account, string username);

    // функция регистрации
    function registerUser(string calldata username) public {
        require(!isRegistered[msg.sender], "User already registered");
        //Запрещает повторно регистрировать одного и того же пользователя
        require(bytes(username).length > 0, "Username required");

        users[msg.sender] = User(username, msg.sender);

        isRegistered[msg.sender] = true;

        emit UserRegistered(msg.sender, username);

    }

    // getter для фронта
    function getUser(address account) public view returns (User memory) {
        return users[account];
    }
}
