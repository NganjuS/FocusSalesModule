IF NOT EXISTS (
    SELECT 1 
    FROM INFORMATION_SCHEMA.COLUMNS 
    WHERE TABLE_NAME = 'fsm_TemporaryAdvancePayments' AND COLUMN_NAME = 'CreatedOn'
)
BEGIN
    ALTER TABLE fsm_TemporaryAdvancePayments ADD CreatedOn DateTime;
END