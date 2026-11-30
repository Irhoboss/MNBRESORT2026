ALTER TABLE reservations
  ADD COLUMN IF NOT EXISTS downpayment_deadline_at DATETIME NULL,
  ADD COLUMN IF NOT EXISTS downpayment_amount DECIMAL(10,2) NULL,
  ADD COLUMN IF NOT EXISTS downpayment_percent DECIMAL(5,2) NULL,
  ADD COLUMN IF NOT EXISTS policy_accepted_at DATETIME NULL,
  ADD COLUMN IF NOT EXISTS downpayment_policy_version VARCHAR(40) NULL;

ALTER TABLE payments
  ADD COLUMN IF NOT EXISTS payment_kind ENUM('Downpayment','Balance') NOT NULL DEFAULT 'Balance';

ALTER TABLE messages
  ADD COLUMN IF NOT EXISTS recipient_role ENUM('Staff','Admin','Housekeeping') NOT NULL DEFAULT 'Staff';

INSERT IGNORE INTO resort_settings(setting_key,setting_value) VALUES
  ('downpayment_percent','20'),
  ('downpayment_deadline_hours','24'),
  ('gcash_account_name',''),
  ('gcash_account_number',''),
  ('gcash_qr_url','');
