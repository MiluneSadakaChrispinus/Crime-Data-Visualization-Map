-- Create database (if not exists)
CREATE DATABASE IF NOT EXISTS crime_map;
USE crime_map;

-- Create table
DROP TABLE IF EXISTS crimes;
CREATE TABLE crimes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  crime_type VARCHAR(50) NOT NULL,
  description TEXT,
  date_occurred DATE NOT NULL,
  latitude DOUBLE NOT NULL,
  longitude DOUBLE NOT NULL,
  INDEX idx_date (date_occurred),
  INDEX idx_lat (latitude),
  INDEX idx_lon (longitude)
);

-- Sample data (small set). You can replace with a larger CSV import later.
INSERT INTO crimes (crime_type, description, date_occurred, latitude, longitude) VALUES
('Theft','Phone snatching near market','2025-07-15',-1.286389,36.817223),
('Burglary','House break-in at night','2025-07-18',-1.292066,36.821945),
('Assault','Fight outside bar','2025-07-20',-1.280000,36.820000),
('Theft','Pickpocket at bus station','2025-06-12',-1.300000,36.800000),
('Robbery','Mugging on main road','2025-05-30',-1.285000,36.825000),
('Theft','Shoplifting in mall','2025-07-01',-1.290000,36.810000),
('Assault','Domestic dispute reported','2025-04-22',-1.295000,36.822000),
('Burglary','Attempted break-in','2025-03-15',-1.283000,36.815000),
('Theft','Bicycle stolen','2025-02-28',-1.275000,36.805000),
('Robbery','Store robbed at night','2025-01-10',-1.288000,36.818000);