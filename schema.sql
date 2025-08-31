-- Main Users Table (For all roles: Admin, ASM, SO, Salesman, and Customer Logins)
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY, -- e.g., USR001, USR002
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Super Admin', 'ASM', 'SO', 'Salesman', 'C&F', 'Super Stockist', 'Distributor') NOT NULL,
    mobile_number VARCHAR(20),
    status ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
    unique_code VARCHAR(255), -- For initial registration verification
    manager_id VARCHAR(255), -- Self-referencing key for hierarchy
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Customers / Parties Table
CREATE TABLE customers (
    id VARCHAR(255) PRIMARY KEY, -- e.g., choice-cnf-001, choice-ss-001
    party_name VARCHAR(255) NOT NULL,
    customer_type ENUM('C&F', 'Super Stockist', 'Distributor', 'Retailer') NOT NULL,
    contact_person VARCHAR(255),
    mobile_number VARCHAR(20) NOT NULL,
    address TEXT,
    gst_number VARCHAR(15),
    status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
    assigned_to_id VARCHAR(255), -- Link to parent customer (e.g., Retailer -> Distributor)
    user_account_id VARCHAR(255) UNIQUE, -- Link to the user login account if applicable
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assigned_to_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (user_account_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Products Table
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY, -- e.g., prod001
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
    price_cnf DECIMAL(10, 2) NOT NULL,
    price_ss DECIMAL(10, 2) NOT NULL,
    price_dist DECIMAL(10, 2) NOT NULL,
    price_ret DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Orders Table
CREATE TABLE orders (
    id VARCHAR(255) PRIMARY KEY, -- e.g., ORD001
    customer_id VARCHAR(255) NOT NULL,
    salesman_id VARCHAR(255) NOT NULL,
    order_date DATE NOT NULL,
    status ENUM('Booked', 'Pending', 'Dispatched', 'Delivered', 'Cancelled') NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    order_method VARCHAR(50),
    special_note TEXT,
    location_url VARCHAR(2048),
    pack_type VARCHAR(100),
    dispatched_bags INT,
    dispatched_transport_name VARCHAR(255),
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
    price_per_unit DECIMAL(10, 2) NOT NULL, -- The price at the time of order
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id)
);

-- Attendance & Visits Table
CREATE TABLE attendance_visits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    visit_type ENUM('C&F', 'Super Stockist', 'Distributor', 'Market Visit'),
    customer_id VARCHAR(255),
    market_details TEXT,
    location_url VARCHAR(2048),
    start_time DATETIME NOT NULL,
    end_time DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id)
);

-- Tasks Table
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status ENUM('Open', 'In Progress', 'Completed', 'On Hold') NOT NULL DEFAULT 'Open',
    priority ENUM('High', 'Medium', 'Low') NOT NULL DEFAULT 'Medium',
    category VARCHAR(50),
    assignee_id VARCHAR(255) NOT NULL,
    creator_id VARCHAR(255) NOT NULL,
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (assignee_id) REFERENCES users(id),
    FOREIGN KEY (creator_id) REFERENCES users(id)
);

-- Task Comments/Chat Table
CREATE TABLE task_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Pre-populating the Super Admin "MD"
INSERT INTO users (id, name, email, password_hash, role, status) VALUES
('USR_MD_SUPERADMIN', 'MD', 'md@example.com', 'SUPER_SECURE_PASSWORD_HASH', 'Super Admin', 'Approved');
