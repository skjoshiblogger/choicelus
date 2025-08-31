-- Users Table: Stores all user types including internal team and external customers
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role ENUM('ASM', 'SO', 'Salesman', 'C&F', 'Super Stockist', 'Distributor', 'Retailer', 'Super Admin') NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    mobile VARCHAR(20),
    avatar_url VARCHAR(255),
    assigned_to VARCHAR(255), -- Foreign key to another user (manager)
    status ENUM('Pending', 'Approved', 'Rejected', 'Inactive') DEFAULT 'Pending',
    unique_code VARCHAR(255), -- For new registrations
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_to) REFERENCES users(id)
);

-- Customers Table: Detailed information about business entities
CREATE TABLE customers (
    id VARCHAR(255) PRIMARY KEY,
    party_name VARCHAR(255) NOT NULL,
    type ENUM('C&F', 'Super Stockist', 'Distributor', 'Retailer') NOT NULL,
    contact_person VARCHAR(255),
    mobile VARCHAR(20),
    address TEXT,
    gst_number VARCHAR(15),
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    assigned_to_user VARCHAR(255), -- Link to the user (e.g., Salesman) responsible
    assigned_to_customer VARCHAR(255), -- Link to the parent customer in the hierarchy (e.g., a Distributor is assigned to a Super Stockist)
    location_url VARCHAR(255), -- For geo-tagging, especially for retailers
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_to_user) REFERENCES users(id),
    FOREIGN KEY (assigned_to_customer) REFERENCES customers(id)
);

-- Products Table
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    packing_details VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Product Variants Table
CREATE TABLE product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    price_cnf DECIMAL(10, 2),
    price_ss DECIMAL(10, 2),
    price_distributor DECIMAL(10, 2),
    price_retailer DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Orders Table
CREATE TABLE orders (
    id VARCHAR(255) PRIMARY KEY,
    customer_id VARCHAR(255) NOT NULL,
    salesman_id VARCHAR(255) NOT NULL,
    order_date DATE NOT NULL,
    status ENUM('Pending', 'Booked', 'Dispatched', 'Delivered', 'Cancelled') NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_method VARCHAR(50),
    special_note TEXT,
    dispatch_bags INT,
    dispatch_transport VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (salesman_id) REFERENCES users(id)
);

-- Order Items Table
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL,
    product_variant_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL, -- Price at the time of order
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_variant_id) REFERENCES product_variants(id)
);

-- Attendance Table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    visit_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME,
    location_url VARCHAR(255),
    customer_id VARCHAR(255),
    market_visit_details TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Tasks Table
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Open', 'In Progress', 'Completed', 'On Hold') DEFAULT 'Open',
    priority ENUM('High', 'Medium', 'Low') DEFAULT 'Medium',
    category VARCHAR(50),
    creator_id VARCHAR(255) NOT NULL,
    assignee_id VARCHAR(255) NOT NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (creator_id) REFERENCES users(id),
    FOREIGN KEY (assignee_id) REFERENCES users(id)
);

-- Task Chat Table
CREATE TABLE task_chat (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    sent_to VARCHAR(255), -- Can be a user ID or a role group like 'ASM Team'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Insert Super Admin User
INSERT INTO users (id, name, role, email, password_hash, status) 
VALUES ('MD001', 'MD', 'Super Admin', 'admin@example.com', 'your_super_secure_hashed_password', 'Approved');