using FocusSalesModule.Models;
using System;
using System.Linq;

namespace FocusSalesModule.Helpers
{
    public static class BarcodeHelper
    {   
        public static ScaleBarcode ParseScaleBarcode(this string barcode)
        {
            //2301210002258
            string weightRaw = barcode.Substring(7, 5);
            return new ScaleBarcode
            {
                Identifier = barcode.Substring(0, 1),
                ItemCode = barcode.Substring(1, 5),
                Separator = barcode.Substring(6, 1),
                WeightRaw = weightRaw,
                WeightKg = int.Parse(weightRaw) / 1000m,
                CheckDigit = barcode.Substring(12, 1)
            };
        }
    }
}