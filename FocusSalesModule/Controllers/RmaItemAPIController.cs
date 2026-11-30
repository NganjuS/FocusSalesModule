using FocusSalesModule.Data;
using FocusSalesModule.DTO;
using FocusSalesModule.Helpers;
using FocusSalesModule.Logs;
using FocusSalesModule.Models;
using FocusSalesModule.Queries;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Drawing.Drawing2D;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace FocusSalesModule.Controllers
{
    [RoutePrefix("api/sales")]
    public class RmaItemAPIController : ApiController
    {

        [HttpGet]
        [Route("rmaitems")]
        public HashData<Product> GetRmaItem(int compid, int outletid, string rmano)
        {
            HashData<Product> hashData = new HashData<Product>();
            try
            {
                int txndate = UtilFuncs.GetDateToInt(DateTime.Now);
                if (!IsBarcode(rmano))
                {
                    hashData.data = DbCtx<Product>.GetObj(compid, ProductQueries.GetRmaData(rmano, outletid));
                    if (hashData.data == null)
                    {
                       
                        //Try get code or barcode item
                        var product = DbCtx<Product>.GetObj(compid, ProductQueries.GetBarcodeItem($" (pr.sCode = '{rmano}' or cl.sBarcode1 = '{rmano}') ", outletid, txndate));
                        if (product != null)
                        {
                            product.IsBarcodeItem = true;
                            product.Qty = 1;
                            hashData.data = product;
                            hashData.result = 1;
                            hashData.message = "";
                            return hashData;

                        }

                        hashData.result = -1;
                        hashData.message = "Rma number is not valid";
                        return hashData;
                    }
                    else
                    {
                        if (hashData.data.Stock <= 0)
                        {
                            hashData.result = -1;
                            hashData.message = "Rma has already been utilised !!";
                            return hashData;
                        }
                    }
                }
                else
                {
                    var scaleData = rmano.ParseScaleBarcode();
                    var product = DbCtx<Product>.GetObj(compid, ProductQueries.GetBarcodeItem($" pr.sCode = '{scaleData.ItemCode}' ", outletid, txndate));

                    if (product == null)
                        throw new Exception($"Item with code {scaleData.ItemCode} not found !!");
                    product.IsBarcodeItem =true;
                    product.Qty = scaleData.WeightKg;
                    hashData.data = product;


                }


                    hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        private bool IsBarcode(string rmano)
        {

            return rmano.Length == 13 && rmano.StartsWith("2")  && rmano.Substring(6, 1) == "0";
        }
        [HttpPost]
        [Route("validateschemes")]
        public HashData<ItemLine> GetValdateSchemes(int compid, List<ItemLine> itemLines)
        {
            HashData<ItemLine> hashData = new HashData<ItemLine>();
            try
            { 
                var requiredSchemeItems = itemLines.Where(x => x.SchemeItem == "Yes").ToList();
                //Check if all required scheme items are present
                foreach(var schemeItem in requiredSchemeItems)
                {
                    var schItems = DbCtx<SchemeLine>.GetObjList(compid, TxnQueries.GetMandatorySchemeItemListQry(schemeItem.Item));
                    //Get all scheme items for the main item
                    var addedSchemeItems = itemLines.Where(x => x.LinkedItem == schemeItem.Item).ToList();

                    if (schItems.Count > 0 )
                    {
                        foreach(var schItem in schItems)
                        {
                            var isAdded = addedSchemeItems.Any(x => x.Item == schItem.ItemId);
                            if (!isAdded)
                            {
                                throw new Exception( $"Mandatory scheme item {schItem.ItemName} is not added !!");
                                
                            }
                        }
                                            
                    }
                   
                }

                hashData.result = 1;
                hashData.message = $"No Mandatory Items !!";
                return hashData;


            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("schemermaitems")]
        public HashData<ItemSetLine> GetSchemeRmaItem(int compid, int outletid, int itemid,int txndate,string rmano)
        {
            HashData<ItemSetLine> hashData = new HashData<ItemSetLine>();
            try
            {
                hashData.data = DbCtx<ItemSetLine>.GetObj(compid, ProductQueries.GetSchemeRmaData(itemid,outletid, rmano, txndate));
                if (hashData.data == null)
                {
                    hashData.result = -1;
                    hashData.message = "Rma number is not valid";
                    return hashData;
                }

                //Check if consumed
                if (hashData.data != null)
                {
                    if (hashData.data.Qty <= 0)
                    {
                        hashData.result = -1;
                        hashData.message = "Rma has already been utilised !!";
                        return hashData;
                    }
                }
                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("normalschemeitems")]
        public HashData<ItemSetLine> GetNormalSchemeItems(int compid, int outletid, int itemid, int txndate, string code)
        {
            HashData<ItemSetLine> hashData = new HashData<ItemSetLine>();
            try
            {
                hashData.data = DbCtx<ItemSetLine>.GetObj(compid, ProductQueries.GetSchemeNormalData(itemid, outletid, code, txndate));
                if (hashData.data == null)
                {
                    hashData.result = -1;
                    hashData.message = "code or barcode is invalid";
                    return hashData;
                }

              
                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("schemermaitemlist")]
        public HashData<SchemeLine> GetSchemeRmaItemList(int compid, int outletid, int itemid, int txndate)
        {
            HashData<SchemeLine> hashData = new HashData<SchemeLine>();
            try
            {
                hashData.datalist = DbCtx<SchemeLine>.GetObjList(compid, TxnQueries.GetSchemeItemListQry(outletid,itemid, txndate));

                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("salesreturnrma")]
        public HashData<dynamic> GetSaleReturnRma(int compid, int vtype,int outletid,int memberid, string rmano, string posdocno)
        {
            HashData<dynamic> hashData = new HashData<dynamic>();
            try
            {
                

                hashData.data = DbCtx<dynamic>.GetObj(compid, ProductQueries.GetSalesReturnRmaData(rmano, ""));

                if (hashData.data == null)
                {
                    hashData.result = -1;
                    hashData.message = "Rma is invalid or has already been returned ";
                    return hashData;
                }


                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("loadsalesdata")]
        public HashData<dynamic> LoadSalesData(int compid, int vtype, string docnosearch)
        {
            //Sales data for Sales return
            HashData<dynamic> hashData = new HashData<dynamic>();
            try
            {


                hashData.datalist = DbCtx<dynamic>.GetObjList(compid, ProductQueries.GetSalesReturnSaleByDocNo(docnosearch));

                if (hashData.datalist.Count == 0)
                {
                    hashData.result = -1;
                    hashData.message = "Document has already been returned or  Number is invalid !!";
                    return hashData;
                }

                foreach(var line in hashData.datalist)
                {
                    int bodyid = line.BodyId;
                    string docNo = line.DocNo;
                    // string rmaQry = $"select sRmaNo from tCore_Rma_0 where iBodyId = {bodyid}";
                    string rmaQry = $"select rmamain.sRmaNo from tCore_Rma_0 rmamain where iBodyId = {bodyid} and not exists(select rh.iHeaderId from tCore_Header_0 rh join tCore_Data_0 rd on rd.iHeaderId = rh.iHeaderId left join tCore_HeaderData1793_0  rhe on rhe.iheaderid = rh.iheaderid left join tCore_Rma_0 rrma on rrma.iBodyId = rd.iBodyId where rh.iVoucherType = 1793 and rhe.POSDocNo = '{docNo}' and rrma.sRmaNo = rmamain.sRmaNo)";
                    List<string> rmaList = DbCtx<string>.GetObjList(compid, rmaQry);
                    line.RmaNo = string.Join(",", rmaList);
                    line.Qty = rmaList.Count;
                }
                
                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("rmaitemsnooutlet")]
        public HashData<Product> GetRmaItemNoOutlet(int compid, string stockoutdocno, string rmano)
        {
            HashData<Product> hashData = new HashData<Product>();
            try
            {
                hashData.data = DbCtx<Product>.GetObj(compid, ProductQueries.GetRmaDataStockIn(rmano, stockoutdocno));
                if (hashData.data == null)
                {
                    hashData.result = -1;
                    hashData.message = "Rma number is not valid or has been consumed";
                    return hashData;
                }

                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("rmadata")]
        public HashData<RmaItem> LoadRmaData(int compid, string rmano)
        {
            HashData<RmaItem> hashData = new HashData<RmaItem>();

            try
            {
               RmaItem rmaItem =  DbCtx<RmaItem>.GetObj(compid, ProductQueries.GetRmaItemQry(rmano));
                if(rmaItem != null)
                {
                    hashData.data = rmaItem;
                    hashData.result = 1;
                }
                else
                {
                    hashData.result = -1;
                    hashData.message = "Rma number is not valid or has been consumed";
                }


            }
            catch (Exception ex)
            {
                hashData.result = -1;
                hashData.message = ex.Message;
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
            }
            return hashData;
        }
        [HttpGet]
        [Route("brstockinrma")]
        public HashData<Product> GetBrStockIn(int compid, int outletid, string rmano, string stkoutdocno)
        {
            HashData<Product> hashData = new HashData<Product>();
            try
            {
                List<Product> products = DbCtx<Product>.GetObjList(compid, ProductQueries.GetBrStockIn(rmano, stkoutdocno));
       
                if (products.Count == 0)
                {
                    hashData.result = -1;
                    hashData.message = "Rma was not found";
                    return hashData;
                }

                //Check if already posted
                if (products[0].PostedRma != 0)
                {
                    hashData.result = -1;
                    hashData.message = "Rma has already been utilised !!";
                    return hashData;
                }

                //Check outlets

                string outletQry = $"select count(he.ToOutlet) from tCore_HeaderData5380_0 he join tCore_Header_0 h on h.iHeaderId = he.iHeaderId where he.ToOutlet = {outletid}  and h.sVoucherNo = '{products[0].DocNo}' ";
                int reccount = DbCtx<Int32>.GetScalar(compid , outletQry);
                if(reccount == 0)
                {
                    hashData.result = -1;
                    hashData.message = "From and To outlets do not match";
                    return hashData;
                }

                //if (hashData.data.Stock <= 0)
                //{
                //    hashData.result = -1;
                //    hashData.message = "Rma has already been utilised !!";
                //    return hashData;
                //}
                hashData.data = products[0];
                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
        [HttpGet]
        [Route("stocktransferinrma")]
        public HashData<Product> StockTansferIn(int compid, int outletid, string rmano, string stkoutdocno)
        {
            HashData<Product> hashData = new HashData<Product>();
            try
            {
                stkoutdocno = stkoutdocno.Split(':')[1].ToString();
                List<Product> products = DbCtx<Product>.GetObjList(compid, ProductQueries.GetStockTransferIn(rmano, stkoutdocno));

                if (products.Count == 0)
                {
                    hashData.result = -1;
                    hashData.message = "Rma was not found";
                    return hashData;
                }

                //Check if already posted
                if (products[0].PostedRma != 0)
                {
                    hashData.result = -1;
                    hashData.message = "Rma has already been utilised !!";
                    return hashData;
                }

                //Check outlets

                string outletQry = $"select count(tg.iTag3015) from tCore_Header_0 h join tCore_HeaderData3073_0 he on h.iHeaderId = he.iHeaderId join tCore_Data_0 d on d.iHeaderId = h.iHeaderId join  tCore_Data_Tags_0 tg on tg.iBodyId =  d.iBodyId where tg.iTag3015 = {outletid} and   h.sVoucherNo = '{stkoutdocno}'  ";
                int reccount = DbCtx<Int32>.GetScalar(compid, outletQry);
                if (reccount == 0)
                {
                    hashData.result = -1;
                    hashData.message = "From and To outlets do not match";
                    return hashData;
                }

                //if (hashData.data.Stock <= 0)
                //{
                //    hashData.result = -1;
                //    hashData.message = "Rma has already been utilised !!";
                //    return hashData;
                //}
                hashData.data = products[0];
                hashData.result = 1;
            }
            catch (Exception ex)
            {
                Logger.writeLog(ex.Message);
                Logger.writeLog(ex.StackTrace);
                hashData.result = -1;
                hashData.message = ex.Message;
            }
            return hashData;
        }
    }
}
