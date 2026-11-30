var Focus8WAPI = {
    ENUMS: {
        MODULE_TYPE: {
            MASTER: 1,
            TRANSACTION: 2,
            UI: 3,
            GLOBAL: 4
        },

        REQUEST_TYPE: {
            GET: 1,
            SET: 2,
            CONTINUE: 3
        },

        REQUEST_TYPE_UI: {
            SET_POPUP_COORDINATE: 1,
            OPEN_POPUP: 2,
            CLOSE_POPUP: 3,
            GOTOHOMEPAGE: 4,
            OPEN_INVOICE_DESIGNER: 5,
            AWAKE_SESSION: 6,
            LOGOUT: 7
        }
    },

    getFieldValue: function (sCallbackFn, Field, iModuleType, isFieldId, iRequestId, bStruct) {
        var obj = null;

        try {
            obj = {
                moduleType: iModuleType,
                rowIndex: 0,
                isFieldId: isFieldId,
                requestType: Focus8WAPI.ENUMS.REQUEST_TYPE.GET,
                objData: { fieldid: Field },
                iRequestId: iRequestId,
                sCallbackFn: sCallbackFn,
                bStruct: bStruct
            };

            if (Focus8WAPI.PRIVATE.isValidInput(obj, false) == true) {
                Focus8WAPI.PRIVATE.postMessage(obj);
            }
        }
        catch (err) {
            alert("Exception: Focus8WAPI.getFieldValue " + err.message);
        }
    },

    setFieldValue: function (sCallbackFn, Field, Value, iModuleType, isFieldId, iRequestId, bStruct) {
        var obj = null;

        try {
            obj = {
                moduleType: iModuleType,
                rowIndex: 0,
                isFieldId: isFieldId,
                requestType: Focus8WAPI.ENUMS.REQUEST_TYPE.SET,
                objData: { fieldid: Field, value: Value },
                iRequestId: iRequestId,
                sCallbackFn: sCallbackFn,
                bStruct: bStruct
            };

            if (Focus8WAPI.PRIVATE.isValidInput(obj, false) == true) {
                Focus8WAPI.PRIVATE.postMessage(obj);
            }
        }
        catch (err) {
            alert("Exception: Focus8WAPI.setFieldValue " + err.message);
        }
    },

    getBodyFieldValue: function (sCallbackFn, Field, iModuleType, isFieldId, iRowIndex, iRequestId, bStruct) {
        var obj = null;

        try {
            obj = {
                moduleType: iModuleType,
                rowIndex: iRowIndex,
                isFieldId: isFieldId,
                requestType: Focus8WAPI.ENUMS.REQUEST_TYPE.GET,
                objData: { fieldid: Field },
                iRequestId: iRequestId,
                sCallbackFn: sCallbackFn,
                bStruct: bStruct
            };

            if (Focus8WAPI.PRIVATE.isValidInput(obj, true) == true) {
                Focus8WAPI.PRIVATE.postMessage(obj);
            }
        }
        catch (err) {
            alert("Exception: Focus8WAPI.getBodyFieldValue " + err.message);
        }
    },

    setBodyFieldValue: function (sCallbackFn, Field, Value, iModuleType, isFieldId, iRowIndex, iRequestId, bStruct) {
        var obj = null;

        try {
            obj = {
                moduleType: iModuleType,
                rowIndex: iRowIndex,
                isFieldId: isFieldId,
                requestType: Focus8WAPI.ENUMS.REQUEST_TYPE.SET,
                objData: { fieldid: Field, value: Value },
                iRequestId: iRequestId,
                sCallbackFn: sCallbackFn,
                bStruct: bStruct
            };

            if (Focus8WAPI.PRIVATE.isValidInput(obj, true) == true) {
                Focus8WAPI.PRIVATE.postMessage(obj);
            }
        }
        catch (err) {
            alert("Exception: Focus8WAPI.setBodyFieldValue " + err.message);
        }
    },

    continueModule: function (iModuleType, result) {
        var obj = null;

        try {
            obj = {};
            obj.moduleType = iModuleType;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE.CONTINUE;
            obj.result = result;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.continueModule " + err.message);
        }
    },

    openPopup: function (url, sCallback) {
        var obj = null;

        try {
            if (Focus8WAPI.PRIVATE.isNullOrEmpty(url, true) == true) {
                return (false);
            }

            obj = {};
            obj.URL = url;
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.OPEN_POPUP;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.openPopup " + err.message);
        }

        return (true);
    },

    closePopup: function () {
        var obj = null;

        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.CLOSE_POPUP;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.closePopup " + err.message);
        }
    },

    gotoHomePage: function () {
        var obj = null;

        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.GOTOHOMEPAGE;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.gotoHomePage " + err.message);
        }
    },

    logout: function () {
        var obj = null;

        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.LOGOUT;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.logout " + err.message);
        }
    },

    awakeSession: function () {
        var obj = null;

        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.AWAKE_SESSION;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.awakeSession " + err.message);
        }
    },

    setPopupCoordinates: function (sLeft, sTop, sWidth, sHeight) {
        var obj = null;
        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.SET_POPUP_COORDINATE;
            obj.Left = sLeft;
            obj.Top = sTop;
            obj.Width = sWidth;
            obj.Height = sHeight;
            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.openPopup " + err.message);
        }

        return (true);
    },

    getGlobalValue: function (sCallbackFn, sVariable, iRequestId) {
        var obj = null;

        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.GLOBAL;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE.GET;
            obj.Variable = sVariable;
            obj.iRequestId = iRequestId;
            obj.sCallbackFn = sCallbackFn;

            Focus8WAPI.PRIVATE.postMessage(obj);
        }
        catch (err) {
            alert("Exception: Focus8WAPI.getGlobalValue " + err.message);
        }
    },

    openInvoiceDesigner: function (sCallbackFn, LayoutId, iVouchertype, iHeaderId, eModuleType, HeaderGroup, iSubReportId, bSaveHTMLSource, iRequestId) {
        var obj = null;
        try {
            obj = {};
            obj.moduleType = Focus8WAPI.ENUMS.MODULE_TYPE.UI;
            obj.requestType = Focus8WAPI.ENUMS.REQUEST_TYPE_UI.OPEN_INVOICE_DESIGNER;
            obj.LayoutId = LayoutId;
            obj.iVouchertype = iVouchertype;
            obj.iHeaderId = iHeaderId;
            obj.ModuleType = eModuleType;
            obj.HeaderGroup = HeaderGroup;
            obj.iSubReportId = iSubReportId;
            obj.bSaveHTMLSource = bSaveHTMLSource;
            obj.sCallbackFn = sCallbackFn;
            obj.iRequestId = iRequestId;
            Focus8WAPI.PRIVATE.postMessage(obj);
            return obj;
        }
        catch (err) {
            alert("Exception: Focus8WAPI.openPopup " + err.message);
        }
    },

    PRIVATE: {
        isValidInput: function (obj, bBodyField) {
            try {
                if (Focus8WAPI.PRIVATE.isValidObject(obj.moduleType) == false || obj.moduleType.toString() == "") {
                    alert("Validation Exception: Please pass Module Type parameter");

                    return (false);
                }

                if (Focus8WAPI.PRIVATE.isValidObject(obj.isFieldId) == false || obj.isFieldId.toString() == "") {
                    alert("Validation Exception: Please pass isFieldId parameter");

                    return (false);
                }

                if (Focus8WAPI.PRIVATE.isValidObject(obj.objData.fieldid) == false) {
                    alert("Validation Exception: Please pass Field parameter");

                    return (false);
                }
                else {
                    if (Array.isArray(obj.objData.fieldid) == true) {
                        if (obj.objData.fieldid.length == 0) {
                            alert("Validation Exception: Please pass Field parameter");

                            return (false);
                        }
                    }
                }


                if (bBodyField == true) {
                    if (Focus8WAPI.PRIVATE.isValidObject(obj.rowIndex) == false || isNaN(obj.rowIndex)) {
                        alert("Validation Exception: Row Index should be number type");

                        return (false);
                    }

                    if (obj.rowIndex == 0) {
                        alert("Validation Exception: Row Index should be greater than 0 for Body Fields");

                        return (false);
                    }
                }
            }
            catch (err) {
                alert("Exception: {Focus8WAPI.PRIVATE.isValidInput} " + err.message);
            }

            return (true);
        },

        postMessage: function (obj) {
            try {
                obj.FromClient = true;
                window.parent.postMessage(obj, "*");
            }
            catch (err) {
                alert("Exception: Focus8WAPI.PRIVATE.postMessage " + err.message);
            }
        },

        onReceiveMessage: function (evt) {
            var objReturnData = null;
            var obj = null;

            try {
                Focus8WAPI.PRIVATE.stopKeyProcess(evt);
                objReturnData = evt.data;

                // Client                
                if (Focus8WAPI.PRIVATE.isValidObject(objReturnData.FromClient) == true) {
                    return;
                }

                console.log('Focus8WAPI::Received Response: ', JSON.stringify(objReturnData));

                if (Focus8WAPI.PRIVATE.isNullOrEmpty(objReturnData.sCallbackFn, true) == false) {
                    obj = {};
                    obj.returnCode = objReturnData.response.lValue;
                    obj.message = objReturnData.response.sValue;
                    obj.data = objReturnData.response.data;
                    obj.fieldId = objReturnData.fieldId;
                    obj.requestType = objReturnData.requestType;
                    obj.moduleType = objReturnData.moduleType;
                    obj.iRequestId = objReturnData.iRequestId;

                    if (Focus8WAPI.PRIVATE.isValidObject(objReturnData.RowsInfo) == true) {
                        obj.RowsInfo = objReturnData.RowsInfo;
                    }

                    eval(objReturnData.sCallbackFn)(obj);
                }
            }
            catch (err) {
                alert("Exception: Focus8WAPI.PRIVATE.onReceiveMessage " + err.message);
            }
        },

        isValidObject: function (obj) {
            try {
                if (typeof obj == "undefined" || obj == null) {
                    return (false);
                }

                return (true);
            }
            catch (err) {
                alert("Exception: {Focus8WAPI.PRIVATE.isValidObject} " + err.message);
            }

            return (false);
        },

        isNullOrEmpty: function (sValue, bTrim) {
            var bResult = false;

            try {
                if (Focus8WAPI.PRIVATE.isValidObject(sValue) == false || (typeof sValue).toLowerCase() != "string" || sValue.length <= 0) {
                    return (true);
                }

                if (Focus8WAPI.PRIVATE.isValidObject(bTrim) == true && bTrim == true) {
                    if (sValue.trim().length == 0) {
                        return (true);
                    }
                }
            }
            catch (err) {
                alert("Exception: {Focus8WAPI.PRIVATE.isNullOrEmpty} " + err.message);
                bResult = true;
            }

            return (bResult);
        },

        stopKeyProcess: function (evt) {
            try {
                if (Focus8WAPI.PRIVATE.isValidObject(evt) == false) {
                    return;
                }

                if (evt.preventDefault) {
                    evt.preventDefault();
                }
                else {
                    evt.returnValue = false;
                }

                if (evt.bubbles == true) {
                    evt.stopPropagation();
                }
            }
            catch (err) {
                alert("Exception: {Focus8WAPI.PRIVATE.stopKeyProcess} " + err.message);
            }
        }
    }

}
window.addEventListener('message', Focus8WAPI.PRIVATE.onReceiveMessage);
var initialRequestId = 0;
var requestsProcessed = [];
var requestId = 0;
var companyid = 0;
var outletid = 0;
var sessionid = "";
var vtype = 0;
var docDate = 0;
var docno = "";
var totalRows = 0;
var shadowItemList = [];
var validRows = 0;
var lineRequestsProcessed = [];
var lineRequestId = 0;
var rowNo = 0;
function resetDefaults() {

    lineRequestsProcessed = [];
    shadowItemList = [];
    requestId = 0;
    companyid = 0;
    sessionid = "";
    vtype = 0;
    docno = "";
    totalRows = 0;
    freeItemsList = [];
    validRows = 0;
}
function isRequestProcessed(iRequestId) {

    for (let i = 0; i < requestsProcessed.length; i++) {
        if (requestsProcessed[i] == iRequestId) {
            return true;
        }
    } return false;
}

function isLineRequestProcessed(iRequestId) {

    for (let i = 0; i < lineRequestsProcessed.length; i++) {
        if (lineRequestsProcessed[i] == iRequestId) {
            return true;
        }
    } return false;
}
function initRmaSearch(response) {

    
    //if (initialRequestId != 0) {
    //    resetDefaults()
    //}
    //initialRequestId = response.iRequestId;
    //resetDefaults();
    setupSweetAlert();
    onSearch(response);
    ++requestId;

    
}
function onSearch(response) {

    const label = Array.from(document.querySelectorAll("label"))
        .find(l => l.textContent.trim().toLowerCase() === "rma search" || l.textContent.trim().toLowerCase() === "rmasearch");

    if (label) {
        // Try to find the input connected to the label
        let input = null;
    
        // Case 1: label has 'for' attribute
        const forId = label.getAttribute("for");
        if (forId) {
            input = document.getElementById(forId);
        }

        // Case 2: label is next to input in same container
        if (!input) {
        
            input = label.parentElement.querySelector("input");
        }


        // Focus input if found
        if (input) {
            console.log("Setting focus !!!");

            if (!input.hasKeyListener) {

                input.addEventListener("keydown", function (event) {
                    if ((event.key === "Enter" || event.keyCode === 13) && !Swal.isVisible()) {
                        event.preventDefault(); // optional — stops form submission

                        initRmaSearchProcess();


                        // your custom action here
                    }
                });

                input.hasKeyListener = true; // custom flag
            }

            input.focus();
        }
    }
}
function initRmaSearchProcess() {
    ++requestId;
   
    Focus8WAPI.getFieldValue("getRma", ["", "DocNo", "RmaSearch", "Outlet", "Date"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, requestId);

}
function clearSearchField(clearField)
{
    ++requestId;

    Focus8WAPI.setFieldValue("afterLineAdded", [clearField], [""], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, requestId);
    if (clearField == "RmaSearch") {

        setRmaSearchFocus();

    }
   
}
function setRmaSearchFocus() {
   
    // Find the label with text "Rma Search"
    const label = Array.from(document.querySelectorAll("label"))
        .find(l => l.textContent.trim().toLowerCase() === "rma search" || l.textContent.trim().toLowerCase() === "rmasearch");

    if (label) {
        // Try to find the input connected to the label
        let input = null;
       
        // Case 1: label has 'for' attribute
        const forId = label.getAttribute("for");
        if (forId) {
            input = document.getElementById(forId);
        }

        // Case 2: label is next to input in same container
        if (!input) {
         
            input = label.parentElement.querySelector("input");
        }

        // Focus input if found
        if (input) {
         
            input.focus();
            if (Swal.isVisible()) {

                Swal.getConfirmButton().focus();
            }
        }
    }

}
function getRma(response) {
    if (isRequestProcessed(response.iRequestId)) {
        return;
    }
 
    requestsProcessed.push(response.iRequestId);

    validRows = response.data[0].RowsInfo.iValidRows;
    
    shadowItemList = [];
    freeItemsList = [];
    lineRequestsProcessed = [];
    
    companyid = response.data[0].CompanyId;
    sessionid = response.data[0].SessionId;
    vtype = response.data[0].iVoucherType;
    docno = response.data[1].FieldValue;
    let rmano = response.data[2].FieldValue;
    outletid = response.data[3].FieldValue;
    docDate = response.data[4].FieldValue;
    if (rmano.trim().length == 0) {

      
        return;
    }

    if (outletid == 0) {

        showMessageAlert("Select outlet to continue !!! ","warning");
        return;
    }
    searchRma(rmano, outletid)

}
async function searchRma(rmano, outletid)
{
    try
    {
       
        let url = `/focussalesmodule/api/sales/rmaitems/?compid=${companyid}&outletid=${outletid}&rmano=${rmano}`;
        let response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        let dataObj = await response.json();

       
        clearSearchField("RmaSearch");
        if (dataObj.result == -1) {

            showMessageAlert(dataObj.message, "error");            
            return;
        }
        else {

            curItemName = '';
            shadowItemList = [];
            freeItem = '';
            loopMssg = '';
            curRow = 0;
            loadedItem = null;
           
            if (validRows == 0) {

                
                setLineItemsToDoc(1, dataObj.data)
                
            }
            else {
                
                getExistingItems(dataObj.data)
            }
            
        }

        }
        catch (err) {

            showMessageAlert("Error when searching Rma: " + err,"error");
    
        }
        finally {
            
        }

}
var loadedItem = null;
var curItemName = "";
var curRow = 0;
var freeItemsList = [];
var loopMssg = '';
function getExistingItems(item) {
    loadedItem = item;
    lineRequestsProcessed = [];
    
    for (i = 0; i < validRows; i++) {
        
        Focus8WAPI.getBodyFieldValue("getDocBodyData", ["", "Item", "Unit", "RMA", "Quantity", "Rate", "Gross", "Discount", "SchemeItem", "LinkedItem"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, i + 1, i + 1);
        //After last row
        //problem area
        
    }
}
function getDocBodyData(response) {

   
    if (isLineRequestProcessed(response.iRequestId)) {
       
        return;
    }

    lineRequestsProcessed.push(response.iRequestId);
   
    var docNo = response.data[1].FieldValue;
    var companyid = response.data[0].CompanyId;
    var sessid = response.data[0].SessionId;
    var vtype = response.data[0].iVoucherType;
    //"Item", "Unit", "RMA", "Quantity", "Rate", "Gross"
    let payload = {

        "compid": companyid, "vtype": vtype, "sessid": sessid, "docno": docNo, "Item": response.data[1].FieldValue, "Unit": response.data[2].FieldValue, "RMA": response.data[3].FieldValue, "Qty": response.data[4].FieldValue, "Rate": response.data[5].FieldValue, "Gross": response.data[6].FieldValue, Discount: response.data[7].FieldValue, "SchemeItem": response.data[8].FieldValue, LinkedItem: response.data[9].FieldValue
    };
    shadowItemList.push(payload);
   
    if (response.iRequestId == validRows) {


        //Check if a scheme item exists in the list
        let schemeInSystem = shadowItemList.some(x => x.SchemeItem == 'Yes');
        console.log("Scheme item in system: " + schemeInSystem);
        console.log(shadowItemList);
        console.log(loadedItem);
        if (schemeInSystem) {
            //Filter out scheme items and prepare list of original items
            showMessageAlert("Only one scheme item allowed per document  !!", "warning");
            return;


        }
        //
       
            //check if rma exists
            // let rmaExists = false;
            //Find Item in shadow list
        let itemExists = shadowItemList.find(x => x.Item == loadedItem.ItemId);
        //For barcode items, dont allow duplicates
        //if (loadedItem.IsBarcodeItem && itemExists) {
        //    showMessageAlert("Item already exists !!", "warning");
        //    return;
        //}

        if (itemExists) {

                let rmaExists = itemExists.RMA.find(x => x == loadedItem.RmaNo);
                console.log(rmaExists);
                rowNo = shadowItemList.indexOf(itemExists) + 1;

                if (rmaExists) {
                    
                    showMessageAlert("RMA already exists !!", "warning");
                   
                    let newQty = itemExists.RMA.length;
                    let gross = formatNum(newQty) * formatNum(itemExists.Rate);

                    let vatrate = formatNum(loadedItem.VAT);
                    let vatratecalc = vatrate > 0 ? vatrate / 100 : 0;
                    let taxableValue = gross / (1 + vatratecalc);
                    let vatamt = taxableValue * vatratecalc;

                    Focus8WAPI.setBodyFieldValue("afterLineAdded", ["RMA", "Quantity", "Rate", "Discount", "Gross", "Taxable Value", "Vat"], [itemExists.RMA, newQty, itemExists.Rate, itemExists.Discount, gross, taxableValue, vatamt], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, rowNo, requestId);
                    //clearSearchField();
                    return;
                }
                else {
                    //clearSearchField();
                   
                    ++requestId;
                    if (!loadedItem.IsBarcodeItem) {

                        itemExists.RMA.push(loadedItem.RmaNo);
                        let newQty = itemExists.RMA.length;
                        let gross = formatNum(newQty) * formatNum(itemExists.Rate);

                        let vatrate = formatNum(loadedItem.VAT);
                        let vatratecalc = vatrate > 0 ? vatrate / 100 : 0;
                        let taxableValue = gross / (1 + vatratecalc);
                        let vatamt = taxableValue * vatratecalc;


                        Focus8WAPI.setBodyFieldValue("afterLineAdded", ["RMA", "Quantity", "Rate", "Discount", "Gross", "Taxable Value", "Vat"], [itemExists.RMA, newQty, itemExists.Rate, itemExists.Discount, gross, taxableValue, vatamt], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, rowNo, requestId);

                    }
                    else
                    {


                        let newQty = formatNum(loadedItem.Qty) + formatNum(itemExists.Qty);
                        let gross = formatNum(newQty) * formatNum(itemExists.Rate);

                        let vatrate = formatNum(loadedItem.VAT);
                        let vatratecalc = vatrate > 0 ? vatrate / 100 : 0;
                        let taxableValue = gross / (1 + vatratecalc);
                        let vatamt = taxableValue * vatratecalc;
                      

                        Focus8WAPI.setBodyFieldValue("afterLineAdded", ["Quantity", "Rate", "Discount", "Gross", "Taxable Value", "Vat"], [newQty, itemExists.Rate, itemExists.Discount, gross, taxableValue, vatamt], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, rowNo, requestId);

                    }
                  


                }

            }
            else {
               
                setLineItemsToDoc(validRows + 1, loadedItem)
            }

       
    }

}
function formatNum(value) {

    if (isNaN(parseFloat(value)))
        return 0.00;

    let val = parseFloat(value);

    return Math.round((val + Number.EPSILON) * 100) / 100;
}

async function setLineItemsToDoc(rowNo, item) {
    curItemName = item.ItemName;
 
    if (item.HasScheme) {

        let result = { isConfirmed: item.HasMandatory }

        if (!item.HasMandatory) {

             result = await Swal.fire({
                title: 'Confirm Scheme Item Selection',
                text: 'This item has scheme items, do you want to load them?',
                icon: 'info',
                showCancelButton: true,
                allowOutsideClick: false,
                confirmButtonText: 'Yes, proceed',
                cancelButtonText: 'Ignore'
            });
        }

        if (result.isConfirmed) {

            if (item.HasScheme && shadowItemList.length > 0) {
                showMessageAlert("Cannot mixmatch scheme and normal item  !!", "warning");
                return;
            }

            setDataToUI(rowNo, item,'Yes');
            console.log("Load schemes ...");
            curRow = 0;
            setSwalStyling();
            await addSchemes(item, rowNo);
        }
        else {

            item.SchemeDocNo = "";
            setDataToUI(rowNo, item, 'No');
        }
    }
    else {
        item.SchemeDocNo = "";
        setDataToUI(rowNo, item, 'No');
       

    }
}
function setDataToUI(rowNo, item, hasScheme) {

    ++requestId;
    let gross = formatNum(item.Qty) * formatNum(item.Price);

    let vatrate = formatNum(item.VAT);
    let vatratecalc = vatrate > 0 ? vatrate / 100 : 0;
    let taxableValue = gross / (1 + vatratecalc);
    let vatamt = taxableValue * vatratecalc;
    console.log("Calcs:", gross, taxableValue, vatrate, vatamt)

    Focus8WAPI.setBodyFieldValue("afterLineAdded", ["Item", "ItemCode", "Unit", "Quantity", "Rate", "Gross", "RMA", "Taxable Value", "Vat", "SchemeItem", "LinkedItem", "SchemeDocNo"], [item.ItemId, item.ItemCode, item.UnitId, item.Qty, item.Price, gross, item.RmaNo, taxableValue, vatamt, hasScheme, 0, item.SchemeDocNo],
        Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, rowNo, requestId);
}

function isRmaExistsInDoc(rmaNo) {
    console.log("Checking if Rma No exists ..." + rmaNo);

    for (const item of freeItemsList) {

        if (item.RmaNoList.includes(rmaNo)) {
            console.log(item);
            console.log("Rma in list");
            return true;
        }
    }
    return false;
  
}
function isFreeItemAssigned(orig, freeItem) {
    for (const item of freeItemsList) {

        if (item.FreeItemId == freeItem.ItemId && item.RmaNoList.length >= item.Qty) {

            return true;
        }
    }
    return false;
}
var itemSchemeList = [];

async function addSchemes(origitem, rowNo) {

    let getRmaItem = true;
    itemSchemeList = [];
    curRow = rowNo;
    await getSchemeItemList(origitem);
    let itemliststr = showItemList();
    while (getRmaItem)
    {
        console.log("Getting rma ...");
        const result = await  Swal.fire({
            title: 'Scan Scheme Item Rma No',
            html: `<div>${itemliststr}</div><div id="swal-msg" style="color:#d33;font-size:0.9em;min-height:1.2em;">${loopMssg}</div>`,
            input: 'text',
            inputPlaceholder: '',
            showCancelButton: true,
            allowOutsideClick: false,
            position: 'top', 
            confirmButtonText: 'Add',
            cancelButtonText: 'Done',
            didRender: () => {

              
                const popup = Swal.getPopup();

                popup.querySelector('.swal2-actions').style.gap = '100px';
                popup.querySelector('.swal2-title').style.textAlign = 'left';
                popup.querySelector('.swal2-html-container').style.textAlign = 'left';
                popup.querySelector('.swal2-actions').style.justifyContent = 'flex-start';
            },
            inputValidator: (value) => {
                if (!value) return 'This field is required';
            }
        });

        const rmaNo = result.value;
        if (!result.isConfirmed) {

            //Check if all mandatory scheme items are added
            if (!validateMandatorySchemeItems()) {

                loopMssg = "Please add all mandatory scheme items";
                continue;
            }
            else {

                getRmaItem = false;
                return;
            }
           
        }

        try {

            //Search if rma already added for the scheme item
            //console.log("Checking RMA:", rmaNo.trim());
            loopMssg = "";
            if (!origitem.IsBarcodeItem) {

                if (isRmaExistsInDoc(rmaNo.trim())) {

                    console.log("RMA already added for the scheme item !!");
                    showSchemeAlert("RMA already added for the scheme item !!", "warning");
                    continue;

                }
                else {

                    await getSchemeRmaItem(origitem, rmaNo.trim());
                }

            }
            else {

                await getNormalItemSchemes(origitem, rmaNo.trim());

            }
           
            
        }
        catch (err) {

            showSchemeAlert(err, "error");
            //getRmaItem = false;
        }
       

    }
   // setRmaSearchFocus();
}
function validateMandatorySchemeItems() {

    let mandatoryItems = itemSchemeList.filter(x => x.IsMandatory);

    for (const item of mandatoryItems) {
       let itemExists = freeItemsList.some(x => x.FreeItemId === item.ItemId);
       if (!itemExists) {
           return false;
       }
    }
    return true;
    
}
function showItemList() {

    let itemStr = '';
    let i = 1;
    for (const item of itemSchemeList) {

        let requiredStr = item.IsMandatory ? "(Required)" : "";
        itemStr += `<li>${i}. ${item.ItemName} ${requiredStr}</li>`;
        ++i;
    }

    return `<ul>${itemStr}<li><hr/></li></ul>` ;
}
async function getSchemeItemList(origitem) {

    let url = `/focussalesmodule/api/sales/schemermaitemlist/?compid=${companyid}&outletid=${outletid}&itemid=${origitem.ItemId}&txndate=${docDate}`;

    let response = await fetch(url);
    let dataObj = await response.json();
    itemSchemeList = dataObj.datalist;

}
async function getNormalItemSchemes(origitem, rmano) {

    let url = `/focussalesmodule/api/sales/normalschemeitems/?compid=${companyid}&outletid=${outletid}&itemid=${origitem.ItemId}&txndate=${docDate}&code=${rmano}`;
    let response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
    }

    let dataObj = await response.json();

    if (dataObj.result != 1) {

        showSchemeAlert(dataObj.message);
        console.log("Cannot continue ...");
    }
    else {

        //Check maximum rma assigned for the scheme item
        //if (isFreeItemAssigned(origitem, dataObj.data)) {
        //    showSchemeAlert("Only one unique item allowed per scheme item", "warning");
        //    return;
        //}
        let itemExists = freeItemsList.filter(x => x.FreeItemId == dataObj.data.ItemId);

        if (itemExists.length > 0) {
            showSchemeAlert("Item already exists", "warning")
            return;
        }

        console.log("Scheme item found, setting row...", curRow);
        await setSchemeItemsToDoc(origitem, dataObj.data)
    }
}
async function getSchemeRmaItem(origitem, rmano) {

    let url = `/focussalesmodule/api/sales/schemermaitems/?compid=${companyid}&outletid=${outletid}&itemid=${origitem.ItemId}&txndate=${docDate}&rmano=${rmano}`;
    let response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
    }

    let dataObj = await response.json();

    if (dataObj.result != 1) {

        showSchemeAlert(dataObj.message);
        console.log("Cannot continue ...");
    }
    else {

        //Check maximum rma assigned for the scheme item
        //if (isFreeItemAssigned(origitem, dataObj.data)) {
        //    showSchemeAlert("Only one unique item allowed per scheme item", "warning");
        //    return;
        //}

        console.log("Scheme item found, setting row...", curRow);
        await setSchemeItemsToDoc(origitem, dataObj.data)
    }
    //console.log(dataObj);
    
    
}
async function setSchemeItemsToDoc(origitem, item) {

   console.log(item);
    ++requestId;
   
    //Find if free item aleady exists in the document
    let itemExists = freeItemsList.filter(x => x.FreeItemId == item.ItemId);

    if (itemExists.length > 0) {

        let curItem = itemExists[0];
        if (curItem.RmaNoList.includes(item.RmaNo)) {

            showSchemeAlert("RMA already added for the scheme item !!", "warning")
            return;
        }

        if (curItem.RmaNoList.length >= item.Qty) {

            showSchemeAlert("Maximum scheme items reached  !!", "warning")
            return;
        }
        
        curItem.RmaNoList.push(item.RmaNo);
        let newQty = curItem.RmaNoList.length;
        let gross = formatNum(newQty) * formatNum(curItem.Rate);

        let vatrate = formatNum(curItem.VAT);
        let vatratecalc = vatrate > 0 ? vatrate / 100 : 0;
        let taxableValue = gross / (1 + vatratecalc);
        let vatamt = taxableValue * vatratecalc;

        loopMssg = '';
        Focus8WAPI.setBodyFieldValue("afterSchemeLineAdded", ["RMA", "Quantity", "Rate", "Discount", "Gross", "Taxable Value", "Vat"], [curItem.RmaNoList, newQty, curItem.Rate, curItem.Discount, gross, taxableValue, vatamt], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, curItem.RowNo, requestId);

        ++requestId;
        Focus8WAPI.setFieldValue("afterLineAdded", ["SchemeDesc"], [item.SchemeDesc], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, requestId);
    }
    else {


        
        curRow += 1;
        let qty = 1;
        let gross = formatNum(qty) * formatNum(item.Rate);

        let vatrate = formatNum(item.VAT);
        let vatratecalc = vatrate > 0 ? vatrate / 100 : 0;
        let taxableValue = gross / (1 + vatratecalc);
        let vatamt = taxableValue * vatratecalc;
        
        if (item.IsBarcodeItem) {

            freeItemsList.push({ IsBarcodeItem: item.IsBarcodeItem,ItemId: origitem.ItemId, FreeItemId: item.ItemId, FreeItemCode: item.ItemCode, FreeItemBarcode: item.Barcode, RmaNoList:[], IsMandatory: item.IsMandatory, RowNo: curRow, Rate: formatNum(item.Rate), VAT: vatrate });

            Focus8WAPI.setBodyFieldValue("afterSchemeLineAdded", ["Item", "ItemCode", "Quantity", "Rate", "Gross", "Taxable Value", "Vat", "SchemeItem", "LinkedItem", "SchemeDocNo"], [item.ItemId, item.ItemCode, qty, item.Rate, gross, item.RmaNo, taxableValue, vatamt, "Yes", origitem.ItemId, ""], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, curRow, requestId);
            ++requestId;
            Focus8WAPI.setFieldValue("afterLineAdded", ["SchemeDesc"], [item.SchemeDesc], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, requestId);

        }
        else {

            freeItemsList.push({ IsBarcodeItem: item.IsBarcodeItem, ItemId: origitem.ItemId, FreeItemId: item.ItemId, FreeItemCode: item.ItemCode, FreeItemBarcode: item.Barcode, RmaNoList: [item.RmaNo], IsMandatory: item.IsMandatory, RowNo: curRow, Rate: formatNum(item.Rate), VAT: vatrate });

            Focus8WAPI.setBodyFieldValue("afterSchemeLineAdded", ["Item", "ItemCode", "Quantity", "Rate", "Gross", "RMA", "Taxable Value", "Vat", "SchemeItem", "LinkedItem", "SchemeDocNo"], [item.ItemId, item.ItemCode, qty, item.Rate, gross, item.RmaNo, taxableValue, vatamt, "Yes", origitem.ItemId, ""], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, curRow, requestId);

            ++requestId;
            Focus8WAPI.setFieldValue("afterLineAdded", ["SchemeDesc"], [item.SchemeDesc], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, requestId);
        }

        

    }

   
}
function afterLineAdded(response) {

    setRmaSearchFocus();

    if (Swal.isVisible()) {

        Swal.getConfirmButton().focus();
    }
}
function afterSchemeLineAdded(response) {


    //if (Swal.isVisible()) {

    //    Swal.getConfirmButton().focus();
    //}
}
//Remove item RMA
var validRemovalRows = 0;
var removalRmaNo = "";
var removalRequestsProcessed = [];
var removalRequestId = 0;

function initRemoveRma(response) {  

    ++removalRequestId;

    Focus8WAPI.getFieldValue("getRemoveRmaList", ["", "DocNo", "RemoveRma", "Outlet"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, removalRequestId);
}

function isRemoveRequestProcessed(iRequestId) {

    for (let i = 0; i < removalRequestsProcessed.length; i++) {
        if (removalRequestsProcessed[i] == iRequestId) {
            return true;
        }
    } return false;
}

function getRemoveRmaList(response) {

    if (isRemoveRequestProcessed(response.iRequestId)) {
        return;
    }

    validRemovalRows = response.data[0].RowsInfo.iValidRows;
    removalRequestsProcessed = [];
    companyid = response.data[0].CompanyId;
    sessionid = response.data[0].SessionId;
    vtype = response.data[0].iVoucherType;
    docno = response.data[1].FieldValue;
    let rmano = response.data[2].FieldValue;
    outletid = response.data[3].FieldValue;
    if (rmano.trim().length == 0 || validRemovalRows == 0) {

        return;
    }

    getRemovalItems(rmano)
}
function getRemovalItems(rmano) {
    removalRmaNo = rmano;
    for (i = 0; i < validRows; i++) {
        
        Focus8WAPI.getBodyFieldValue("removeRmaData", ["", "Item", "Unit", "RMA", "Quantity", "Rate", "Gross"], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, i + 1, i + 1);
        //After last row
        //problem area

    }
}


function removeRmaData(response) {

    
    if (isRemoveRequestProcessed(response.iRequestId)) {
       
        return;
    }

    removalRequestsProcessed.push(response.iRequestId);
    let rmaList = response.data[3].FieldValue; 
    rmaExists = rmaList.find(x => x == removalRmaNo);
    if (rmaExists) {
   
        rmaList = rmaList.filter(x => x != removalRmaNo);
        ++requestId;
        let newQty = rmaList.length;
        if (rmaList.length == 0) {
          
            Focus8WAPI.setBodyFieldValue("afterLineAdded", [ "Item", "Unit", "RMA", "Quantity", "Rate", "Gross"], ["0","0",[],0,0,0], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, response.iRequestId, requestId);
        }
        else {

            Focus8WAPI.setBodyFieldValue("afterLineAdded", ["RMA", "Quantity"], [rmaList, newQty], Focus8WAPI.ENUMS.MODULE_TYPE.TRANSACTION, false, response.iRequestId, requestId);
        }
       
    }
    clearSearchField("RemoveRma");
}
function setupSweetAlert() {

    if (!document.querySelector('link[href$="sweetalert2.min.css"]')) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "/focussalesmodule/content/sweetalert2.min.css";
        document.head.appendChild(link);
    }

    if (!document.querySelector('script[src$="sweetalert2.all.min.js"]')) {
        const script = document.createElement("script");
        script.src = "/focussalesmodule/scripts/sweetalert2.all.min.js";
        script.onload = () => {

            isAlertActive = true;
        };
        document.body.appendChild(script);
    }
}
function showMessageAlert(mssg, status) {
    //Status 'success', 'error', 'warning', 'info', 'question'
    if (isAlertActive)
        Swal.fire(
            {
                title: 'Message', text: mssg, icon: status, didOpen: () => {
                    Swal.getConfirmButton().focus();
                }, didClose: () => {
                    setRmaSearchFocus();
                }
            });
}
function showSchemeAlert(mssg, status) {
    //Status 'success', 'error', 'warning', 'info', 'question'
    loopMssg = curItemName +': '+ mssg;
    //if (isAlertActive)
    //    Swal.fire(
    //        {
    //            title: 'Message',
    //            text: mssg,
    //            icon: status, 
    //        });
    
}
function setSwalStyling() {

    if (!document.getElementById('swal-compact-styles')) {
        const style = document.createElement('style');
        style.id = 'swal-compact-styles';
        style.textContent = `
    .swal-compact { width: 280px !important; padding: 1rem !important; font-size: 13px !important; }
    .swal-compact .swal2-title { font-size: 1rem !important; }
    .swal-compact .swal2-icon { width: 3em !important; height: 3em !important; }
  `;
        document.head.appendChild(style);
    }
}