USE smarthub_iot;

-- Seed Buildings (3 buildings)
INSERT INTO buildings (name, address, floors) VALUES
('TechTower Alpha', '123 Innovation Blvd, Silicon Valley, CA 94025', 12),
('GreenPlex Business Hub', '456 Eco Drive, Austin, TX 78701', 8),
('Skyline Corporate Center', '789 Metro Ave, New York, NY 10001', 20);

-- Seed Users (3 users, passwords are "Password@123!" hashed)
INSERT INTO users (name, email, phone, password_hash, building_id, floor, role) VALUES
('Admin User', 'admin@smarthub.com', '+1-555-0001', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBpj2BJnBvOeVe', 1, 1, 'admin'),
('Alice Johnson', 'alice@tenant.com', '+1-555-0002', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBpj2BJnBvOeVe', 1, 5, 'tenant'),
('Bob Williams', 'bob@tenant.com', '+1-555-0003', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBpj2BJnBvOeVe', 2, 3, 'tenant');

-- Seed Sensors (10 sensors)
INSERT INTO sensors (name, type, location, floor, building_id, status, threshold, installed_date) VALUES
('Temp-A101', 'Temperature', 'Server Room A', 1, 1, 'active', 28.0, '2024-01-15'),
('Humid-A201', 'Humidity', 'Office Suite 201', 2, 1, 'active', 70.0, '2024-01-15'),
('Motion-A301', 'Motion', 'Lobby Area', 3, 1, 'active', 1.0, '2024-02-01'),
('AQI-A401', 'Air Quality', 'Conference Room 401', 4, 1, 'active', 150.0, '2024-02-01'),
('Energy-A501', 'Energy', 'Electrical Panel A', 5, 1, 'active', 10000.0, '2024-02-10'),
('Temp-B101', 'Temperature', 'Data Center B', 1, 2, 'active', 25.0, '2024-01-20'),
('Humid-B201', 'Humidity', 'Open Office B2', 2, 2, 'inactive', 65.0, '2024-01-20'),
('Motion-B301', 'Motion', 'Parking Level', 3, 2, 'maintenance', 1.0, '2024-03-01'),
('AQI-C101', 'Air Quality', 'Rooftop Garden', 1, 3, 'active', 100.0, '2024-03-05'),
('Energy-C201', 'Energy', 'Main Electrical C', 2, 3, 'active', 15000.0, '2024-03-05');

-- Seed Sensor Readings (20 readings)
INSERT INTO sensor_readings (sensor_id, value, unit, timestamp) VALUES
(1, 22.5, '°C', '2024-03-10 08:00:00'),
(1, 23.1, '°C', '2024-03-10 09:00:00'),
(1, 29.8, '°C', '2024-03-10 10:00:00'),
(1, 24.2, '°C', '2024-03-10 11:00:00'),
(2, 55.0, '%', '2024-03-10 08:00:00'),
(2, 60.5, '%', '2024-03-10 09:00:00'),
(2, 72.3, '%', '2024-03-10 10:00:00'),
(3, 0.0, 'detected', '2024-03-10 08:00:00'),
(3, 1.0, 'detected', '2024-03-10 09:30:00'),
(4, 95.0, 'AQI', '2024-03-10 08:00:00'),
(4, 120.0, 'AQI', '2024-03-10 10:00:00'),
(4, 160.0, 'AQI', '2024-03-10 12:00:00'),
(5, 8500.0, 'kWh', '2024-03-10 08:00:00'),
(5, 9200.0, 'kWh', '2024-03-10 10:00:00'),
(5, 10500.0, 'kWh', '2024-03-10 14:00:00'),
(6, 21.0, '°C', '2024-03-10 08:00:00'),
(6, 22.8, '°C', '2024-03-10 10:00:00'),
(9, 88.0, 'AQI', '2024-03-10 08:00:00'),
(10, 12000.0, 'kWh', '2024-03-10 08:00:00'),
(10, 14500.0, 'kWh', '2024-03-10 16:00:00');
