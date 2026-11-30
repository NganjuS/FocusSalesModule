var posBaseUrl = `/focussalesmodule/`
var postRequestId = 0;
var postRequestsProcessed = [];
var postValidRows = 0;
var postShadowItemList = [];
var discountVoucherList = [];
var linepostRequestsProcessed = [];
var isProcessing = false; 


var paymentHeaderObj = {

    LoginId: 0, Vtype: 0, CompId: 0, SessionId: "", DocNo: "", DocDate: 0, OutletId: 0, CostCenterId: 0, CustomerId: 0, MemberId: 0
};
function resetUI() {

    postRequestId = 0;
    postRequestsProcessed = [];
    postValidRows = 0;
    postShadowItemList = [];
    linepostRequestsProcessed = [];
}

function isPostRequestProcessed(iRequestId) {

    for (let i = 0; i < postRequestsProcessed.length; i++) {
        if (postRequestsProcessed[i] == iRequestId) {
            return true;
        }
    } return false;
}
function isPostLineRequestProcessed(iRequestId) {

    for (let i = 0; i < linepostRequestsProcessed.length; i++) {
        if (linepostRequestsProcessed[i] == iRequestId) {
            return true;
        }
    } return false;
}

function openPOS(response) {

    console.log(isProcessing);
    if (isProcessing) {
        return;
    }

    isProcessing = true
    resetUI();
   
    console.log(response)
    console.log("Called open pop up")
    console.log("postRequestId", postRequestId);
    console.log("Request Obj", postRequestsProcessed);
    ++postRequestId;
    Focus8WAPI.getFieldValue("getDocumentAmount", ["", "DocNo", "Date", "Outlet", "Cost Center", "CustomerAC", "Member", "Employee", "CreditSales", "DocumentTagId", "Detailed Notes", "CreditNarration"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, postRequestId);

    ++postRequestId
  
    
}
function setGrandTotal(response) {

    console.log("Setting grand total");
    console.log(response)
    
}
function getDocumentAmount(response) {

    if (isPostRequestProcessed(response.iRequestId)) {
        return;
    }
    postRequestsProcessed.push(response.iRequestId);

    postValidRows = response.data[0].RowsInfo.iValidRows;
    
    paymentHeaderObj.LoginId = response.data[0].LoginId;
    paymentHeaderObj.Vtype = response.data[0].iVoucherType;
    paymentHeaderObj.CompId = response.data[0].CompanyId;
    paymentHeaderObj.SessionId = response.data[0].SessionId;
    paymentHeaderObj.DocNo = response.data[1].FieldValue;
    paymentHeaderObj.DocDate = response.data[2].FieldValue;
    paymentHeaderObj.OutletId = response.data[3].FieldValue;
    paymentHeaderObj.CostCenterId = response.data[4].FieldValue;
    paymentHeaderObj.CustomerId = response.data[5].FieldValue;
    paymentHeaderObj.MemberId = response.data[6].FieldValue;
    paymentHeaderObj.EmployeeId = response.data[7].FieldValue;
    paymentHeaderObj.IsCreditSale = response.data[8].FieldValue;    
    paymentHeaderObj.DocumentTagId = response.data[9].FieldValue;
    paymentHeaderObj.ReasonforParking = response.data[10].FieldValue;
    paymentHeaderObj.CreditNarration = response.data[11].FieldValue;

    if (paymentHeaderObj.CustomerId == 0) {
        alert("Select customer to continue !!!!");

        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        return;
    }
    if (paymentHeaderObj.OutletId == 0) {

        alert("Select outlet to continue !!!!");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
       
        return;
    }
    if (paymentHeaderObj.CostCenterId == 0) {
        alert("Select cost center to continue !!!!");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        return;
    }
    if (paymentHeaderObj.MemberId == 0) {
        alert("Select member to continue !!!!");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        return;
    }
    if (paymentHeaderObj.EmployeeId == 0) {
        alert("Select employee to continue !!!!");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        return;
    }

    if (paymentHeaderObj.IsCreditSale && paymentHeaderObj.CreditNarration.trim().length == 0) {

        alert("Credit Narration is required !!!!");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        return;

    }

    if (postValidRows == 0) {

        alert("Enter products to continue !!!!");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        return;
    }
  
    ++postRequestId;
    
    Focus8WAPI.getBodyFieldValue("getFooterData", ["Additional Charges"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, -1, postRequestId);

}
function getFooterData(response) {

    if (isPostRequestProcessed(response.iRequestId)) {
        return;
    }
    postRequestsProcessed.push(response.iRequestId);

    paymentHeaderObj.ParkingChrgs = parseFloat(response.data[0].FieldValue);
    if (paymentHeaderObj.ParkingChrgs > 0 && paymentHeaderObj.ReasonforParking == 0)
       {
            alert("Select reason for parking to continue !!!!");
            isProcessing = false;
            Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
            return;
        }

    

    for (i = 0; i < postValidRows; i++) {

        Focus8WAPI.getBodyFieldValue("getDocPostData", ["", "Item", "Unit", "RMA", "Quantity", "Rate", "Gross", "Discount", "SchemeItem", "LinkedItem"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, i + 1, i + 1);
        //After last row
        //problem area

    }
}
function getDocPostData(response) {


    if (isPostLineRequestProcessed(response.iRequestId)) {

        return;
    }

    linepostRequestsProcessed.push(response.iRequestId);

    

    //"Item", "Unit", "RMA", "Quantity", "Rate", "Gross"
    let payload = {
        "Item": response.data[1].FieldValue, "Unit": response.data[2].FieldValue, "RMA": response.data[3].FieldValue, "Qty": formatNum(response.data[4].FieldValue), "Rate": formatNum(response.data[5].FieldValue), "Gross": formatNum(response.data[6].FieldValue), "Discount": formatNum(response.data[7].FieldValue), "SchemeItem": response.data[8].FieldValue, LinkedItem: response.data[9].FieldValue
    };
    postShadowItemList.push(payload);

    if (response.iRequestId == postValidRows) {

        console.log("Finished loading items, continuing to post");
        console.log(postShadowItemList);

        let amount = formatNum(postShadowItemList.reduce((sum, item) => sum + item.Gross, 0));
        let discAmt = formatNum(postShadowItemList.reduce((sum, item) => sum + item.Discount, 0));

        if (amount <= 0) {
            alert("Sale amount not valid !!");
            isProcessing = false;
            Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
            return;
        }

        for (let i = 0; i < postShadowItemList.length; i++) {

            //Validate Schemes
            if (postShadowItemList[i].SchemeItem != "Yes" && formatNum(postShadowItemList[i].Rate) <= 0) {
                alert(`Rate required for item on line ${i + 1} !! `);
                isProcessing = false;
               Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
                return;
            }
            //Validate scheme item
            if (postShadowItemList[i].SchemeItem == "Yes" && postShadowItemList[i].LinkedItem != 0) {

                let linkedItemObj = postShadowItemList.some(x => x.Item == postShadowItemList[i].LinkedItem);
                if (!linkedItemObj) {
                    alert(`Scheme item required for item on line ${i + 1} !! `);
                    isProcessing = false;
                    Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
                    return;
                }
            }
            
        }
        
        (async () => {
            try {

                //Validate mandatory scheme items
                let schemesExists = postShadowItemList.some(x => x.SchemeItem == "Yes");

                if (schemesExists) {

                    let schresponse = await ValidateSchemeItems(postShadowItemList);
                    console.log("Scheme logs ...");
                    console.log(schresponse);
                    if (schresponse.result != 1) {

                        alert(schresponse.message);
                        isProcessing = false;
                        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
                        return;
                    }
                }
                ++postRequestId
                Focus8WAPI.getBodyFieldValue("getGrandTotal", ["", "GRAND TOTAL", "Additional Charges", "Additional Discount", "BUY NOW PAY LATER"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, -1, postRequestId);
            }
            catch (err) {

                alert(err);
                isProcessing = false;
                Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
                return;
            }

        })();
       
        
    }
    //else {

    //    alert("Could not proceed unable to get items");
    //    ++postRequestId;
    //    isProcessing = false;
    //    Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
    //}

}
async function ValidateSchemeItems(payload) {
    const mainUrl = `${posBaseUrl}/api/sales/validateschemes/?compid=${paymentHeaderObj.CompId}`;
    console.log("Called validate schemes ....", mainUrl);

    const response = await fetch(mainUrl, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(await response.text());
    }

    const dataObj = await response.json();
    console.log(dataObj);
    return dataObj;
}
async function getGrandTotal(response) {

    if (isPostRequestProcessed(response.iRequestId)) {
        return;
    }
    postRequestsProcessed.push(response.iRequestId);

    let grossAmt = formatNum(postShadowItemList.reduce((sum, item) => sum + item.Gross, 0));

    let discAmt = formatNum(postShadowItemList.reduce((sum, item) => sum + item.Discount, 0));

    let grandTotal = formatNum(response.data[1].OutputValue);
    let additionalCharges = formatNum(response.data[2].OutputValue);
    let additionalDisc = formatNum(response.data[3].OutputValue);
    let buyNowPayLater = formatNum(response.data[4].OutputValue);

    let finalTotal = grossAmt - discAmt + additionalCharges - additionalDisc - buyNowPayLater;
    //if (paymentHeaderObj.IsCreditSale) {

    //    isProcessing = false;
    //    Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, true);
    //    return;
    //}
    if (finalTotal <= 0) {

        alert("The sale will proceed with zero net amount");
        isProcessing = false;
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, true);
        return;
    }

    ++postRequestId;
    Focus8WAPI.setFieldValue("afterGrandTotalAdded", ["GRAND TOTAL"], [finalTotal], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, postRequestId);
    
    try {

        let isReversed = await checkIfReversed(paymentHeaderObj.CompId, paymentHeaderObj.DocNo);

        if (isReversed.result == 1) {

            //console.log("Opening sales popup");
            let mainUrl = `${posBaseUrl}/posscreen/openposbeforesave/?compid=${paymentHeaderObj.CompId}&vtype=${paymentHeaderObj.Vtype}&outletid=${paymentHeaderObj.OutletId}&memberid=${paymentHeaderObj.MemberId}&sessionid=${paymentHeaderObj.SessionId}&docno=${paymentHeaderObj.DocNo}&iscreditsale=${paymentHeaderObj.IsCreditSale}&amount=${finalTotal}`

            discountVoucherList = [];
            Focus8WAPI.openPopup(mainUrl);
        }
        else {

            alert(isReversed.message);
            Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
        }
    }
    catch {

        alert("Error validating sales return status, cannot proceed!!!");
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
    }
    

  
}
async function checkIfReversed(compid, docno) {

    let url = `${posBaseUrl}/api/salespayments/issalesreturnposted/?compid=${compid}&docno=${docno}`;
    let response = await fetch(url);
    let dataObj = await response.json();
    return dataObj;
}
function validateBeforeDelete(response)
{
    ++postRequestId;
    Focus8WAPI.getFieldValue("deleteCheck", ["", "DocNo"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, postRequestId);
   
}
async function deleteCheck(response) {
    
    if (isPostRequestProcessed(response.iRequestId)) {
        return;
    }
    postRequestsProcessed.push(response.iRequestId);

    let loginId = response.data[0].LoginId;
    let vtype = response.data[0].iVoucherType;
    let compId = response.data[0].CompanyId;
    let sessionId = response.data[0].SessionId;
    let docNo = response.data[1].FieldValue;

    let isReversed = await checkIfReversed(compId, docNo);

    if (isReversed.result == 1) {

        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, true);
    }
    else {

        alert(isReversed.message);
        Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
    }
}

function validateAfterDelete(response) {

    ++postRequestId;
    Focus8WAPI.getFieldValue("deletePosReceipt", ["", "DocNo"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, postRequestId);

}
async function deletePosReceipt(response) {

    if (isPostRequestProcessed(response.iRequestId)) {
        return;
    }
    postRequestsProcessed.push(response.iRequestId);

    let compId = response.data[0].CompanyId;
    let docNo = response.data[1].FieldValue;
    let sessionId = response.data[0].SessionId;

    let url = `${posBaseUrl}/api/salespayments/delposreceipt/?compid=${compId}&sessionid=${sessionId}&docno=${docNo}`;
    let req = await fetch(url);
    let dataObj = await req.json();
    if (dataObj.result != 1) {

        alert(dataObj.message);
    }

    Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, true);

}
function setDocumentIdentifier(dataObj) {
    ++postRequestId;

    let labelList = [];
    labelList.push("DocumentTagId");
    let valList = [];
    valList.push(dataObj.docIdentifier);

    for (const [key, value] of Object.entries(dataObj.fieldData)) {

        labelList.push(key);
        valList.push(value);
    }


    Focus8WAPI.setFieldValue("afterIdentifierAdded", labelList, valList, Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, postRequestId);

    if (discountVoucherList.length > 0) {

        for (let i = 0; i < postShadowItemList.length; i++) {

            let itemObjList = discountVoucherList.filter(obj => obj.ItemId == postShadowItemList[i].Item)

            if (itemObjList.length > 0) {

                let discAmt = formatNum(itemObjList.reduce((sum, item) => sum + item.Amount, 0))
                let reference = itemObjList.map(x => x.Reference).join(",");
                ++postRequestId;
  
                Focus8WAPI.setBodyFieldValue("afterDiscountAdded", ["VoucherCode", "Voucher Discount"], [reference,discAmt], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, i + 1, postRequestId);
            }
        }
    }
   
   

}
function afterIdentifierAdded(response) {

}
function afterDiscountAdded(response) {

}
function afterGrandTotalAdded(response) {

}
function onPosClosePopupStop() {
    console.log("Popup closed !!!");
    isProcessing = false;
    ++postRequestId;
    Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false);
    Focus8WAPI.closePopup();
    
}
function onPosClosePopupContinue() {
    console.log("Popup closed !!!");
    isProcessing = false;
    ++postRequestId;
    Focus8WAPI.continueModule(Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, true);
    Focus8WAPI.closePopup();
       

}

function formatNum(value) {
    if (isNaN(parseFloat(value)))
        return 0.00;

    let val = parseFloat(value);
    
    return Math.round((val + Number.EPSILON) * 100) / 100;

}

//function formatNum(num) {

//    return isNaN(parseFloat(num)) ? 0.00 : parseFloat(num);
//}
//function formatNum(num) {

//    return isNaN(parseInt(num)) ? 0.00 : parseInt(num);
//}