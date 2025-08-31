-- Users Table: Stores information about all users, including employees and customer accounts.
CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role ENUM('ASM', 'SO', 'Salesman', 'C&F', 'Super Stockist', 'Distributor', 'MD', 'Admin') NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    mobile VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL, -- Storing hashed passwords
    manager_id VARCHAR(255),
    status ENUM('Pending', 'Approved', 'Rejected') NOT NULL DEFAULT 'Pending',
    registration_code VARCHAR(255) UNIQUE, -- For email verification
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Customers Table: Stores information about all business partners (C&F, SS, Distributors, Retailers).
CREATE TABLE customers (
    id VARCHAR(255) PRIMARY KEY,
    party_name VARCHAR(255) NOT NULL,
    type ENUM('C&F', 'Super Stockist', 'Distributor', 'Retailer') NOT NULL,
    contact_person VARCHAR(255),
    mobile VARCHAR(20),
    address TEXT,
    gst_number VARCHAR(15) UNIQUE,
    parent_id VARCHAR(255), -- The customer this entity is assigned to (e.g., Distributor assigned to a Super Stockist)
    status ENUM('Active', 'Inactive') NOT NULL DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    user_id VARCHAR(255), -- Link to a user account if they can log in
    FOREIGN KEY (parent_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);


-- Products Table: Stores all product information, including packing details.
CREATE TABLE products (
    id VARCHAR(255) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    packing_details VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Product Variants Table: Stores different variants for each product (e.g., sizes, weights).
CREATE TABLE product_variants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE(product_id, name),
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Price List Table: Stores role-based pricing for each product variant.
CREATE TABLE price_list (
    id INT AUTO_INCREMENT PRIMARY KEY,
    variant_id INT NOT NULL,
    role ENUM('C&F', 'Super Stockist', 'Distributor', 'Retailer') NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE(variant_id, role),
    FOREIGN KEY (variant_id) REFERENCES product_variants(id) ON DELETE CASCADE
);

-- Orders Table: Header information for each order.
CREATE TABLE orders (
    id VARCHAR(255) PRIMARY KEY,
    customer_id VARCHAR(255) NOT NULL,
    salesman_id VARCHAR(255) NOT NULL, -- The user who placed the order
    order_date DATE NOT NULL,
    status ENUM('Pending', 'Booked', 'Dispatched', 'Delivered', 'Cancelled') NOT NULL DEFAULT 'Pending',
    total_amount DECIMAL(12, 2) NOT NULL,
    order_method VARCHAR(50), -- e.g., 'Online', 'Phone', 'Direct'
    special_note TEXT,
    dispatch_bags INT,
    dispatch_transport VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (salesman_id) REFERENCES users(id)
);

-- Order Items Table: Line items for each order.
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(255) NOT NULL,
    variant_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL, -- Price at the time of order
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (variant_id) REFERENCES product_variants(id)
);

-- Attendance Table: Records daily attendance and visits for sales team.
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    visit_type ENUM('C&F', 'Super Stockist', 'Distributor', 'Market Visit'),
    customer_id VARCHAR(255), -- Nullable for market visits
    market_visit_details TEXT,
    start_time DATETIME NOT NULL,
    end_time DATETIME,
    start_location_lat DECIMAL(9, 6),
    start_location_lon DECIMAL(9, 6),
    end_location_lat DECIMAL(9, 6),
    end_location_lon DECIMAL(9, 6),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL
);

-- Tasks Table: Stores tasks assigned to users.
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    creator_id VARCHAR(255) NOT NULL,
    assignee_id VARCHAR(255) NOT NULL,
    status ENUM('Open', 'In Progress', 'Completed', 'On Hold') NOT NULL DEFAULT 'Open',
    priority ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
    category VARCHAR(50),
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (assignee_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Task Comments Table: Stores chat/comments for each task.
CREATE TABLE task_comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    task_id INT NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    comment TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Insert Super Admin 'MD'
INSERT INTO users (id, name, role, email, mobile, password_hash, status) 
VALUES ('MD001', 'MD', 'MD', 'md@example.com', '1234567890', 'super_secret_hashed_password', 'Approved');
