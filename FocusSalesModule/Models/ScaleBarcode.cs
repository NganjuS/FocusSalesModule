using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace FocusSalesModule.Models
{
    public class ScaleBarcode
    {
        public string Identifier { get; set; }   // "2"
        public string ItemCode { get; set; }     // "301210"
        public string Separator { get; set; }    // "0"
        public string WeightRaw { get; set; }    // "0225"
        public decimal WeightKg { get; set; }    // 0.225
        public string CheckDigit { get; set; }   // "8"
    }
}