-- Database schema for the OrderFlow application

-- Users table to store information about all system users (MD, ASM, SO, Salesman)
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role ENUM('MD', 'ASM', 'SO', 'Salesman') NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    mobile VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(255),
    assigned_to_user_id VARCHAR(255), -- Represents the manager of the user
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (assigned_to_user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Customers table to store all types of customers (C&F, Super Stockist, Distributor, Retailer)
CREATE TABLE customers (
    id VARCHAR(255) PRIMARY KEY,
    party_name VARCHAR(255) NOT NULL,
    type ENUM('C&F', 'Super Stockist', 'Distributor', 'Retailer') NOT NULL,
    contact_person VARCHAR(255),
    mobile VARCHAR(20),
    address TEXT,
    location_url VARCHAR(255), -- For storing Google Maps link, especially for Retailers
    gst_number VARCHAR(15),
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    assigned_to_customer_id VARCHAR(255), -- Represents the parent customer in the hierarchy
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_by_user_id VARCHAR(255),
    FOREIGN KEY (assigned_to_customer_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by_user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Products table
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    packing_details VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Product variants and pricing table
CREATE TABLE product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    price_cnf DECIMAL(10, 2) NOT NULL,
    price_ss DECIMAL(10, 2) NOT NULL,
    price_dist DECIMAL(10, 2) NOT NULL,
    price_ret DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE(product_id, name)
);

-- Orders table
CREATE TABLE orders (
    id VARCHAR(255) PRIMARY KEY,
    customer_id VARCHAR(255) NOT NULL,
    salesman_user_id VARCHAR(255) NOT NULL,
    order_date DATE NOT NULL,
    status ENUM('Pending', 'Dispatched', 'Delivered', 'Cancelled') DEFAULT 'Pending' NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_through VARCHAR(255), -- e.g., Phone, WhatsApp
    pack_type VARCHAR(255),
    location_url VARCHAR(255),
    special_note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (salesman_user_id) REFERENCES users(id)
);

-- Order items table (junction table for orders and products)
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL,
    product_variant_id INT NOT NULL,
    quantity INT NOT NULL,
    price_at_time_of_order DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_variant_id) REFERENCES product_variants(id)
);

-- Attendance table for tracking user visits
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    visit_type VARCHAR(255), -- 'C&F', 'Super Stockist', 'Distributor', or 'Market Visit'
    customer_id VARCHAR(255), -- Nullable for market visits
    market_details TEXT, -- For SO/Salesman market visits
    location_url VARCHAR(255) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Tasks table for assigning tasks between users
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Open', 'In Progress', 'Completed', 'On Hold') DEFAULT 'Open' NOT NULL,
    priority ENUM('High', 'Medium', 'Low') DEFAULT 'Medium' NOT NULL,
    category VARCHAR(255),
    assignee_user_id VARCHAR(255) NOT NULL,
    creator_user_id VARCHAR(255) NOT NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assignee_user_id) REFERENCES users(id),
    FOREIGN KEY (creator_user_id) REFERENCES users(id)
);

-- Task comments for discussions
CREATE TABLE task_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    recipients VARCHAR(255), -- e.g., 'all', 'asm-team', or a user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Seed initial Super Admin "MD" user
INSERT INTO users (id, name, role, email, password_hash)
VALUES ('MD001', 'MD', 'MD', 'md@example.com', 'default_password_hash'); -- Replace with a real hashed password

