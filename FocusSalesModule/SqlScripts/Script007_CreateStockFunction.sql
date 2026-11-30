CREATE OR ALTER FUNCTION dbo.udfGetOutletStock
(
    @pr   int,
    @wh   int,
    @dt   int
)
RETURNS decimal(20,2)
AS
BEGIN
    DECLARE @iStockQty decimal(20,2);

    SELECT @iStockQty = SUM(fQrec + fQiss)
    FROM dbo.vCore_ibals_0
    WHERE iProduct = @pr
      AND iInvTag  = @wh
      AND idate   <= @dt;

    RETURN ISNULL(@iStockQty, 0);
END
GO