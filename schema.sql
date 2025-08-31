-- Users Table
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role ENUM('ASM', 'SO', 'Salesman', 'Admin') NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    mobile VARCHAR(20) UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    assigned_to VARCHAR(255), -- manager's user id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (assigned_to) REFERENCES users(id)
);

-- Customers Table
CREATE TABLE customers (
    id VARCHAR(255) PRIMARY KEY,
    party_name VARCHAR(255) NOT NULL,
    type ENUM('C&F', 'Super Stockist', 'Distributor', 'Retailer') NOT NULL,
    contact_person VARCHAR(255),
    mobile VARCHAR(20),
    address TEXT,
    location_url VARCHAR(2048),
    gst_number VARCHAR(15),
    assigned_to VARCHAR(255), -- parent customer's id
    status ENUM('Active', 'Inactive') DEFAULT 'Active',
    created_by VARCHAR(255) NOT NULL, -- user id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

-- Products Table
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    packing_details VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Product Variants Table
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
    UNIQUE (product_id, name)
);

-- Orders Table
CREATE TABLE orders (
    id VARCHAR(255) PRIMARY KEY,
    customer_id VARCHAR(255) NOT NULL,
    salesman_id VARCHAR(255) NOT NULL,
    order_date DATE NOT NULL,
    status ENUM('Pending', 'Booked', 'Dispatched', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
    total_amount DECIMAL(12, 2) NOT NULL,
    order_through VARCHAR(50),
    pack_type VARCHAR(50),
    location_url VARCHAR(2048),
    special_note TEXT,
    transport_name VARCHAR(255),
    total_bags INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (salesman_id) REFERENCES users(id)
);

-- Order Items Table
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL,
    variant_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id)
);

-- Tasks Table
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Open', 'In Progress', 'Completed', 'On Hold') DEFAULT 'Open',
    priority ENUM('High', 'Medium', 'Low') DEFAULT 'Medium',
    category VARCHAR(50),
    assignee_id VARCHAR(255) NOT NULL,
    creator_id VARCHAR(255) NOT NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assignee_id) REFERENCES users(id),
    FOREIGN KEY (creator_id) REFERENCES users(id)
);

-- Task Comments Table
CREATE TABLE task_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    recipient_scope VARCHAR(50), -- e.g., 'all', 'asm-team', specific user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Attendance Table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    visit_type ENUM('C&F', 'Super Stockist', 'Distributor', 'Market Visit'),
    customer_id VARCHAR(255), -- Can be null for market visits
    market_details TEXT,
    start_time DATETIME NOT NULL,
    end_time DATETIME,
    location_url_start VARCHAR(2048),
    location_url_end VARCHAR(2048),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Insert Super Admin "MD"
INSERT INTO users (id, name, role, email, password_hash, is_active)
VALUES ('MD_ADMIN', 'MD', 'Admin', 'md.admin@example.com', 'default_password_hash', TRUE);
