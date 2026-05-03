-- Insert sample products into the shopez database
-- Run this in MySQL Workbench or command line

INSERT INTO Products (id, name, price, description, features, colors, images, category, rating, reviews, stock, isBestseller, badge, dateCreated) VALUES
('luma-lamp', 'Luma Mushroom Lamp', 120, 'A soft-touch silicone lamp inspired by 1970s space-age design. Emits a warm, diffused glow perfect for late-night reading.', '["Soft-touch silicone", "Warm LED glow", "USB-C rechargeable", "3 brightness levels"]', '["#A8DADC", "#E9C46A", "#E5989B"]', '["https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=800"]', 'Lighting', 4.8, 124, 15, 1, 'Retro Icon', NOW()),

('wave-seat', 'Wave S-Chair', 450, 'The iconic cantilevered chair, reimagined in a smooth matte resin. A masterpiece of minimalist retro-futurism.', '["Single-piece resin", "Ergonomic curve", "Stackable design", "Weather resistant"]', '["#B55151", "#FDF6E3", "#2D2D2D"]', '["https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800"]', 'Furniture', 4.9, 86, 8, 1, 'Designer Pick', NOW()),

('tune-box', 'Cube Mono Speaker', 180, 'A minimalist cube speaker with a single high-fidelity driver. Encased in high-quality matte plastic with a tactile volume dial.', '["High-fidelity driver", "Bluetooth 5.0", "12-hour battery", "Tactile dial"]', '["#E9C46A", "#A7C957", "#FDF6E3"]', '["https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&q=80&w=800"]', 'Electronics', 4.7, 210, 25, 1, 'New Arrival', NOW()),

('vision-set', 'Vision Retro TV', 890, 'A functional art piece. This retro-style television features a rounded-edge display and twin antennas, updated with modern smart features.', '["4K OLED display", "Smart TV OS", "Built-in speakers", "Adjustable antennas"]', '["#E5989B", "#A8DADC", "#B55151"]', '["https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"]', 'Electronics', 4.6, 45, 5, 0, 'Limited Edition', NOW()),

('mod-shelf', 'Modular Pod Unit', 320, 'Rounded-edge shelving units that can be stacked and arranged to fit your space. Made from durable, smooth matte plastic.', '["Modular design", "Easy assembly", "Matte finish", "Lightweight"]', '["#FDF6E3", "#A7C957", "#E9C46A"]', '["https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&q=80&w=800"]', 'Furniture', 4.8, 67, 12, 0, 'Essential', NOW());
