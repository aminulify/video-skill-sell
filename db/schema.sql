-- =========================================================
-- কোর্স রেজিস্ট্রেশন / পেমেন্ট টেবিল
-- Supabase → SQL Editor এ পুরোটা পেস্ট করে Run করুন
-- =========================================================

CREATE TABLE IF NOT EXISTS enrollments (
  id          BIGSERIAL PRIMARY KEY,
  full_name   VARCHAR(120) NOT NULL,
  phone       VARCHAR(20)  NOT NULL,
  email       VARCHAR(255) NOT NULL,
  trx_id      VARCHAR(30)  NOT NULL UNIQUE,      -- একই TrxID দুইবার জমা হবে না
  amount      INTEGER      NOT NULL DEFAULT 500,
  status      VARCHAR(10)  NOT NULL DEFAULT 'Pending'
              CHECK (status IN ('Pending', 'Paid')),
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enrollments_created_at ON enrollments (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enrollments_status     ON enrollments (status);

-- স্ট্যাটাস আপডেট হলে updated_at নিজে থেকেই বদলাবে
CREATE OR REPLACE FUNCTION set_updated_at() RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_enrollments_updated_at ON enrollments;
CREATE TRIGGER trg_enrollments_updated_at
  BEFORE UPDATE ON enrollments
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- নিরাপত্তা: Row Level Security চালু। কেউ ব্রাউজার থেকে Supabase API দিয়ে সরাসরি
-- এই টেবিল পড়তে/লিখতে পারবে না। আমাদের সার্ভার সরাসরি Postgres কানেকশনে কাজ করে, তাই অ্যাপ ঠিকই চলবে।
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
