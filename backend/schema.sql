CREATE DATABASE recycling;
USE recycling;

CREATE TABLE candidates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  experience INT,
  skills TEXT
);

CREATE TABLE evaluations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  candidate_id INT,
  crisis_score INT,
  sustainability_score INT,
  motivation_score INT,
  FOREIGN KEY(candidate_id) REFERENCES candidates(id)
);

CREATE TABLE rankings (
  candidate_id INT PRIMARY KEY,
  total_score INT
);

CREATE TRIGGER update_rank AFTER INSERT ON evaluations
FOR EACH ROW
INSERT INTO rankings(candidate_id, total_score)
VALUES(
NEW.candidate_id,
NEW.crisis_score + NEW.sustainability_score + NEW.motivation_score
);
