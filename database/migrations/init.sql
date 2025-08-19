CREATE TABLE environments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    configuration JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO environments (name, status, configuration) VALUES
('Development', 'active', '{"dockerImage": "dev-image", "terraformConfig": "dev-config"}'),
('Staging', 'inactive', '{"dockerImage": "staging-image", "terraformConfig": "staging-config"}'),
('Production', 'inactive', '{"dockerImage": "prod-image", "terraformConfig": "prod-config"}');