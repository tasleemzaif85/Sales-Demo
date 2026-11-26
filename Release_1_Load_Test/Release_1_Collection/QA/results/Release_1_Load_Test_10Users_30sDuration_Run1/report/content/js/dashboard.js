/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 100.0, "KoPercent": 0.0};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9575289575289575, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Delete Product"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products By Category"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - PATCH"], "isController": false}, {"data": [1.0, 500, 1500, "Refresh Token"], "isController": false}, {"data": [1.0, 500, 1500, "Add New Product"], "isController": false}, {"data": [1.0, 500, 1500, "Get Product By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - PUT"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - POST"], "isController": false}, {"data": [1.0, 500, 1500, "Login (alias: /user/login)"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - DELETE"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - GET"], "isController": false}, {"data": [1.0, 500, 1500, "Search Products"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Carts"], "isController": false}, {"data": [1.0, 500, 1500, "Get Product Category List"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Products"], "isController": false}, {"data": [1.0, 500, 1500, "Update Product (PATCH)"], "isController": false}, {"data": [0.95, 500, 1500, "Get Product Categories"], "isController": false}, {"data": [0.0, 500, 1500, "Get Products - Simulate Delay (perf testing)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products - Paginated"], "isController": false}, {"data": [1.0, 500, 1500, "Update Product (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Caller IP Address"], "isController": false}, {"data": [1.0, 500, 1500, "Login (get access + refresh token)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Authenticated User (alias: /user/me)"], "isController": false}, {"data": [0.95, 500, 1500, "Get Products - Sorted"], "isController": false}, {"data": [1.0, 500, 1500, "Get Authenticated User (me)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products - Field Selection"], "isController": false}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 259, 0, 0.0, 109.36293436293434, 11, 2038, 20.0, 42.0, 337.0, 2033.4, 9.045822855546241, 89.4529135342449, 5.2158028495215145], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Delete Product", 10, 0, 0.0, 21.8, 16, 42, 18.0, 41.300000000000004, 42.0, 42.0, 7.949125596184419, 20.408448430047695, 4.37822933227345], "isController": false}, {"data": ["Get Products By Category", 10, 0, 0.0, 21.6, 16, 35, 18.5, 34.8, 35.0, 35.0, 7.662835249042145, 63.423431513409966, 4.160680076628353], "isController": false}, {"data": ["Test Route - PATCH", 10, 0, 0.0, 25.7, 14, 75, 18.0, 70.70000000000002, 75.0, 75.0, 20.242914979757085, 21.28669028340081, 11.702935222672066], "isController": false}, {"data": ["Refresh Token", 10, 0, 0.0, 27.499999999999996, 17, 38, 28.0, 37.8, 38.0, 38.0, 19.68503937007874, 52.51522514763779, 18.819974163385826], "isController": false}, {"data": ["Add New Product", 10, 0, 0.0, 19.6, 13, 33, 16.0, 32.8, 33.0, 33.0, 7.668711656441718, 9.09386383243865, 8.709679351993865], "isController": false}, {"data": ["Get Product By Id", 10, 0, 0.0, 17.0, 11, 35, 14.5, 34.1, 35.0, 35.0, 7.980845969672785, 20.28101306863528, 4.22423683160415], "isController": false}, {"data": ["Test Route - PUT", 10, 0, 0.0, 17.3, 14, 27, 16.0, 26.300000000000004, 27.0, 27.0, 19.76284584980237, 20.656419836956523, 11.386795948616601], "isController": false}, {"data": ["Test Route - POST", 10, 0, 0.0, 19.4, 14, 29, 17.5, 28.700000000000003, 29.0, 29.0, 19.68503937007874, 20.640455831692915, 11.207400344488189], "isController": false}, {"data": ["Login (alias: /user/login)", 10, 0, 0.0, 23.9, 15, 34, 24.5, 34.0, 34.0, 34.0, 19.267822736030826, 54.651749157032754, 12.19291907514451], "isController": false}, {"data": ["Test Route - DELETE", 10, 0, 0.0, 21.800000000000004, 15, 29, 21.0, 29.0, 29.0, 29.0, 19.76284584980237, 20.76063796936759, 10.769207015810277], "isController": false}, {"data": ["Test Route - GET", 10, 0, 0.0, 26.5, 15, 43, 29.5, 42.1, 43.0, 43.0, 19.68503937007874, 20.600086122047244, 10.30388779527559], "isController": false}, {"data": ["Search Products", 10, 0, 0.0, 22.0, 17, 32, 21.5, 31.200000000000003, 32.0, 32.0, 7.874015748031496, 294.87035556102364, 4.267655019685039], "isController": false}, {"data": ["Get All Carts", 9, 0, 0.0, 19.666666666666668, 17, 24, 19.0, 24.0, 24.0, 24.0, 12.26158038147139, 372.742198143733, 6.4301451805177114], "isController": false}, {"data": ["Get Product Category List", 10, 0, 0.0, 19.9, 12, 36, 16.0, 35.5, 36.0, 36.0, 7.79423226812159, 10.562554803195637, 4.21680144193297], "isController": false}, {"data": ["Get All Products", 10, 0, 0.0, 22.2, 14, 39, 18.5, 38.2, 39.0, 39.0, 20.0, 882.58984375, 10.546875], "isController": false}, {"data": ["Update Product (PATCH)", 10, 0, 0.0, 19.0, 15, 30, 16.0, 29.700000000000003, 30.0, 30.0, 7.968127490039841, 12.420629980079683, 4.575448207171315], "isController": false}, {"data": ["Get Product Categories", 10, 0, 0.0, 89.19999999999999, 13, 730, 17.0, 660.1000000000003, 730.0, 730.0, 7.898894154818325, 27.602932464454977, 4.250283866508688], "isController": false}, {"data": ["Get Products - Simulate Delay (perf testing)", 10, 0, 0.0, 2026.6, 2020, 2038, 2025.0, 2037.6, 2038.0, 2038.0, 3.068425897514575, 135.32357509972385, 1.651076825713409], "isController": false}, {"data": ["Get Products - Paginated", 10, 0, 0.0, 24.1, 17, 41, 21.0, 40.0, 41.0, 41.0, 20.366598778004075, 329.5311704429735, 11.0584266802444], "isController": false}, {"data": ["Update Product (PUT)", 10, 0, 0.0, 21.8, 16, 55, 17.0, 52.20000000000001, 55.0, 55.0, 7.727975270479135, 11.920250917697063, 4.497923106646058], "isController": false}, {"data": ["Get Caller IP Address", 10, 0, 0.0, 18.3, 12, 32, 16.5, 31.5, 32.0, 32.0, 19.880715705765407, 21.69793737574553, 10.367482604373757], "isController": false}, {"data": ["Login (get access + refresh token)", 10, 0, 0.0, 130.0, 39, 337, 65.5, 334.7, 337.0, 337.0, 11.848341232227487, 33.61619705272512, 3.0546504739336493], "isController": false}, {"data": ["Get Authenticated User (alias: /user/me)", 10, 0, 0.0, 27.299999999999997, 16, 44, 26.0, 43.7, 44.0, 44.0, 19.305019305019304, 46.89762306949807, 10.161528716216216], "isController": false}, {"data": ["Get Products - Sorted", 10, 0, 0.0, 106.8, 21, 786, 29.5, 711.8000000000003, 786.0, 786.0, 8.019246190858059, 333.85985740777863, 4.40901914595028], "isController": false}, {"data": ["Get Authenticated User (me)", 10, 0, 0.0, 27.2, 17, 37, 28.0, 36.9, 37.0, 37.0, 19.960079840319363, 48.453873502994014, 10.506331087824352], "isController": false}, {"data": ["Get Products - Field Selection", 10, 0, 0.0, 18.3, 15, 28, 17.5, 27.200000000000003, 28.0, 28.0, 8.071025020177562, 25.95575438861985, 4.476896690879741], "isController": false}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": []}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 259, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
