CREATE TABLE user_profile (
    id BIGSERIAL PRIMARY KEY,
    display_name VARCHAR(255)
);

-- Single row for the single user (id = 1)
INSERT INTO user_profile (id, display_name) VALUES (1, NULL);
