using Focus.Common.DataStructs;
using FocusSalesModule.Data;
using FocusSalesModule.DTO;
using FocusSalesModule.Helpers;
using FocusSalesModule.Models;
using FocusSalesModule.Queries;
using Newtonsoft.Json;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI.WebControls;
using static FocusSalesModule.Config.AppDefaults;
using static FocusSalesModule.Helpers.AppUtilities;
using static FocusSalesModule.Screens.POSSales;

namespace FocusSalesModule.Screens
{
    public class PosReceiptScreenMain
    {
        public const string screenName = "FBI POS Receipt";
        //1,Cash,2,Bank,3,Integration,4,Discount Voucher,5,Credit Note
        
        public static bool IsReceiptPosted(int compid, string docno)
        {
            int vtype = GetReceiptVtype(compid);
            return DbCtx<int>.GetObj(compid, $"select count(*) from tCore_HeaderData{vtype}_0 where posdocno = '{docno}'") > 0;

        }
        public static int GetReceiptHeaderid(int compid, string docno)
        {
            int vtype = GetReceiptVtype(compid);

            return DbCtx<Int32>.GetScalar(compid, $"select top 1 h.iheaderid from tcore_header_0 h join tCore_HeaderData{vtype}_0 h1 on h1.iheaderid = h.iheaderid where h1.posdocno = '{docno}'");

        }
        public static string GetReceiptDocNo(int compid, string docno)
        {
            int vtype = GetReceiptVtype(compid);

            return DbCtx<string>.GetScalar(compid, $"select top 1 h.svoucherno from tcore_header_0 h join tCore_HeaderData{vtype}_0 h1 on h1.iheaderid = h.iheaderid where h1.posdocno = '{docno}'");

        }
        
       
        public static int GetReceiptVtype(int compid)
        {
            return DbCtx<int>.GetObj(compid, $"select iVoucherType from cCore_Vouchers_0 where sName = '{screenName}'");
        }

        public static Hashtable BuildReceiptHeader(int compid,Hashtable docheader, bool isApproved)
        {
            var flags = new Hashtable();
            flags["Suspended"] = !isApproved;
             Int32.TryParse(docheader["HeaderId"].ToString(), out int headerId);
            if (headerId == 0)
                throw new Exception("Unable to retrieve the checkout document  !!");

            CheckoutDTO checkout = GetCheckoutDTO(compid, headerId);

            if (checkout == null)
                throw new Exception("Unable to retrieve the checkout document  !!");

            return new Hashtable()
            {
                { "Account__Id" , checkout.CustomerId},
                { "Cost Center__Id" , checkout.CostCenterId},
                { "Outlet__Id" , checkout.OutletId},
                { "Member__Id" , checkout.MemberId},
                { "POSDocNo" , docheader["DocNo"].ToString()},
                { "Flags" , flags }
            };
        }
        public static Hashtable BuildReceiptHeaderByDoc(int compid,List<CheckoutDTO> posDTOs)
        {
            
            var checkout = posDTOs.FirstOrDefault();
            var flags = new Hashtable();
            flags["Suspended"] = !checkout.IsApproved;

            return new Hashtable()
            {
                { "Account__Id" , checkout.CustomerId},
                { "Cost Center__Id" , checkout.CostCenterId},
                { "Outlet__Id" , checkout.OutletId},
                { "Member__Id" , checkout.MemberId},
                { "POSDocNo" , checkout.DocNo},
                { "Flags" , flags }
            };
        }
        public static CheckoutDTO GetCheckoutDTO(int compid ,int headerid)
        {
            return DbCtx<CheckoutDTO>.GetObj(compid , TxnQueries.GetCheckoutQry(headerid));
        }
        public static List<Hashtable> BuildReceiptLinesByDoc(List<CheckoutDTO> posDTOs, List<BillSettlement> billSettlements)
        {
            List<Hashtable> payLines = new List<Hashtable>();

            foreach (var payment in billSettlements)
            {


                int accountId = AppUtilities.GetAccountId(payment.TypeSelect, payment);
                if (payment.TypeSelect == (Int32)PaymentTypes.Cash)
                {
                    var cashPayment = new Hashtable
                        {
                            {"Account__Id",  accountId },
                            { "Amount" , payment.Amount.ToString()},
                            { "Payment Type__Id", payment.iMasterId },
                            { "ReferenceNo",  payment.Reference}

                        };

                    payLines.Add(cashPayment);
                }
                else
                {

                    if (payment.PayList.Count > 0)
                    {

                        foreach (var pay in payment.PayList)
                        {
                            var bankPayment = new Hashtable
                                {
                                    {"Account__Id",  accountId } ,
                                    { "Amount" , pay.Amount.ToString() },
                                    { "Payment Type__Id", payment.iMasterId },
                                    { "ReferenceNo",  pay.Reference}

                                };
                            payLines.Add(bankPayment);

                        }
                    }
                }

            }

            return payLines;

        }
        public static List<Hashtable> BuildReceiptLines(List<Hashtable> datalist, List<BillSettlement> billSettlements)
        {
            List<Hashtable> payLines = new List<Hashtable>();

            foreach (var payment in billSettlements)
            {


                int accountId = AppUtilities.GetAccountId(payment.TypeSelect, payment);
                if (payment.TypeSelect == (Int32)PaymentTypes.Cash)
                {
                    var cashPayment = new Hashtable
                        {
                            {"Account__Id",  accountId },
                            { "Amount" , payment.Amount.ToString()},
                            { "Payment Type__Id", payment.iMasterId },
                            { "ReferenceNo",  payment.Reference}

                        };

                    payLines.Add(cashPayment);
                }
                else
                {

                    if (payment.PayList.Count > 0)
                    {

                        foreach (var pay in payment.PayList)
                        {
                            var bankPayment = new Hashtable
                                {
                                    {"Account__Id",  accountId } ,
                                    { "Amount" , pay.Amount.ToString() },
                                    { "Payment Type__Id", payment.iMasterId },
                                    { "ReferenceNo",  pay.Reference}

                                };
                            payLines.Add(bankPayment);

                        }
                    }
                }

            }

            return payLines;

        }
        public static List<Hashtable> PaymentBuildReceiptLines(List<Hashtable> datalist, List<TemporaryPaymentDataDto> billSettlements)
        {
            List<Hashtable> payLines = new List<Hashtable>();
            
                foreach (var payment in billSettlements)
                {
                                  
                        var cashPayment = new Hashtable
                        {
                            {"Account__Id",  payment.SelectedAccount },
                            { "Amount" , payment.Amount.ToString()},
                            { "Payment Type__Id", payment.PaymentMethodId },
                            { "ReferenceNo",  payment.Reference}

                        };
                       
                        payLines.Add(cashPayment);                        
                  
                }
            
            return payLines;
        
        }
        public static List<Hashtable> PaymentBuildReceiptLinesByDoc(List<CheckoutDTO> posDTOs, List<TemporaryPaymentDataDto> billSettlements)
        {
            List<Hashtable> payLines = new List<Hashtable>();

            foreach (var payment in billSettlements)
            {

                var cashPayment = new Hashtable
                        {
                            {"Account__Id",  payment.SelectedAccount },
                            { "Amount" , payment.Amount.ToString()},
                            { "Payment Type__Id", payment.PaymentMethodId },
                            { "ReferenceNo",  payment.Reference}

                        };

                payLines.Add(cashPayment);

            }

            return payLines;

        }
        static int GetAccountId(int typeSelect, Outlet outlet)
        {
            

            if (typeSelect == (int)PaymentTypes.Bank)
            {
                return outlet.DefaultBankAccount;
            }
            else if (typeSelect == (int)PaymentTypes.Integration)
            {
                return outlet.DefaultOnlineAccount;
            }
            else if (typeSelect == (int)PaymentTypes.DiscountVoucher)
            {
                return outlet.DefaultDiscountAccount;
            }
            else if(typeSelect == (int)PaymentTypes.CreditNote)
            {
                return outlet.DefaultCreditNoteAccount;
            }
            else
            {
                return outlet.DefaultCashAccount;
            }
        }
    }
}