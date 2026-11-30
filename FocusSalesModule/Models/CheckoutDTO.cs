using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace FocusSalesModule.Models
{
    public class CheckoutDTO
    {
        public int  HeaderId { get; set; }
        public string DocNo { get; set; }
        public DateTime DocDate { get; set; }
        public bool IsSuspended { get; set; }
        public bool IsApproved { get; set; }
        public int CustomerId { get; set; }
        public string CustomerName { get; set; }
        public int OutletId { get; set; }
        public string OutletName { get; set; }
        public int MemberId { get; set; }
        public string MemberName { get; set; }
        public int CostCenterId { get; set; }
        public string CostCenterName { get; set; }
        
        public decimal Amount { get; set; }
        public string ReferenceNo { get; set; }
    }
}