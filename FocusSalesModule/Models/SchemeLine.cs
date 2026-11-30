using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace FocusSalesModule.Models
{
    public class SchemeLine
    {
        public bool Status { get; set; }
        public bool IsMandatory { get; set; }
        public bool IsActive { get; set; }
        public int MainItemId { get; set; }
        public string MainItemCode { get; set; }
        public string MainItemName { get; set; }
        public int ItemId { get; set; }
        public string ItemCode { get; set; }
        public string ItemName { get; set; }
        public string SchemeDesc { get; set; }
        public string SetItem { get; set; }
        public string DocNo { get; set; }       
        public string RmaNo { get; set; }
        public decimal Qty { get; set; }
        public decimal Rate { get; set; }
        public decimal Gross { get; set; }
        public decimal VAT { get; set; }
        public decimal MinimumAdvance { get; set; }
        public decimal Discount { get; set; } = 0;
        public decimal TotalQty { get; set; } = 0;
    }
}