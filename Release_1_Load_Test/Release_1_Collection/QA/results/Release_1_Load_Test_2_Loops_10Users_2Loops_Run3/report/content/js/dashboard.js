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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.9849537037037037, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [1.0, 500, 1500, "Get User By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Add New Post"], "isController": false}, {"data": [1.0, 500, 1500, "Delete Recipe"], "isController": false}, {"data": [1.0, 500, 1500, "Get Quote By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Add New Product"], "isController": false}, {"data": [0.975, 500, 1500, "Get Recipes - Paginated"], "isController": false}, {"data": [1.0, 500, 1500, "Update User (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Update User (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Login (alias: /user/login)"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Posts"], "isController": false}, {"data": [0.925, 500, 1500, "Get Recipes - Sorted"], "isController": false}, {"data": [0.925, 500, 1500, "Update Todo (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Update Recipe (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Users"], "isController": false}, {"data": [1.0, 500, 1500, "Delete User"], "isController": false}, {"data": [1.0, 500, 1500, "Get Random Quote"], "isController": false}, {"data": [1.0, 500, 1500, "Update Comment (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Generate 2FA TOTP Code"], "isController": false}, {"data": [1.0, 500, 1500, "Get Product Categories"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Todos"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Quotes"], "isController": false}, {"data": [1.0, 500, 1500, "Update Product (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Todo By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Get Caller IP Address"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products - Field Selection"], "isController": false}, {"data": [1.0, 500, 1500, "Get Recipes By Meal Type"], "isController": false}, {"data": [0.875, 500, 1500, "Get All Recipes"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products By Category"], "isController": false}, {"data": [1.0, 500, 1500, "Mock 200 OK - PATCH"], "isController": false}, {"data": [1.0, 500, 1500, "Get Posts - Sorted"], "isController": false}, {"data": [1.0, 500, 1500, "Get Product By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Add New User"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - PUT"], "isController": false}, {"data": [1.0, 500, 1500, "Get User's Todos"], "isController": false}, {"data": [1.0, 500, 1500, "Get User's Posts"], "isController": false}, {"data": [1.0, 500, 1500, "Filter Users"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Carts"], "isController": false}, {"data": [1.0, 500, 1500, "Get Posts - Field Selection"], "isController": false}, {"data": [1.0, 500, 1500, "Update Post (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Posts - Paginated"], "isController": false}, {"data": [0.975, 500, 1500, "Get Recipe By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products - Paginated"], "isController": false}, {"data": [1.0, 500, 1500, "Get Posts By User Id"], "isController": false}, {"data": [1.0, 500, 1500, "Get Carts - Paginated"], "isController": false}, {"data": [1.0, 500, 1500, "Get Recipe Tags"], "isController": false}, {"data": [1.0, 500, 1500, "Get Authenticated User (alias: /user/me)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Products - Sorted"], "isController": false}, {"data": [1.0, 500, 1500, "Generate Square Image"], "isController": false}, {"data": [1.0, 500, 1500, "Get Authenticated User (me)"], "isController": false}, {"data": [1.0, 500, 1500, "Delete Product"], "isController": false}, {"data": [1.0, 500, 1500, "Get Random Todo"], "isController": false}, {"data": [0.975, 500, 1500, "Delete Cart"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - PATCH"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Comments"], "isController": false}, {"data": [0.975, 500, 1500, "Add New Cart"], "isController": false}, {"data": [1.0, 500, 1500, "Generate Image With Background Color"], "isController": false}, {"data": [1.0, 500, 1500, "Get User's Carts"], "isController": false}, {"data": [1.0, 500, 1500, "Generate Image - Custom Format"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - POST"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - DELETE"], "isController": false}, {"data": [1.0, 500, 1500, "Get Post By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Test Route - GET"], "isController": false}, {"data": [1.0, 500, 1500, "Search Products"], "isController": false}, {"data": [1.0, 500, 1500, "Create Custom Mock Response"], "isController": false}, {"data": [0.975, 500, 1500, "Delete Todo"], "isController": false}, {"data": [1.0, 500, 1500, "Get Quotes - Paginated"], "isController": false}, {"data": [1.0, 500, 1500, "Mock 200 OK - GET"], "isController": false}, {"data": [1.0, 500, 1500, "Get Post Tags"], "isController": false}, {"data": [1.0, 500, 1500, "Search Posts"], "isController": false}, {"data": [1.0, 500, 1500, "Get Comments For Post"], "isController": false}, {"data": [1.0, 500, 1500, "Search Users"], "isController": false}, {"data": [1.0, 500, 1500, "Update Comment (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Cart By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Get Comment By Id"], "isController": false}, {"data": [1.0, 500, 1500, "Add New Recipe"], "isController": false}, {"data": [1.0, 500, 1500, "Add New Comment"], "isController": false}, {"data": [1.0, 500, 1500, "Get Post Tag List"], "isController": false}, {"data": [1.0, 500, 1500, "Get Carts By User Id"], "isController": false}, {"data": [1.0, 500, 1500, "Login (get access + refresh token)"], "isController": false}, {"data": [0.975, 500, 1500, "Update Cart"], "isController": false}, {"data": [1.0, 500, 1500, "Mock 200 OK - DELETE"], "isController": false}, {"data": [1.0, 500, 1500, "Generate Image With Text + Colors"], "isController": false}, {"data": [0.95, 500, 1500, "Update Todo (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Mock 201 Created - POST"], "isController": false}, {"data": [1.0, 500, 1500, "Refresh Token"], "isController": false}, {"data": [1.0, 500, 1500, "Get Posts By Tag"], "isController": false}, {"data": [1.0, 500, 1500, "Get Recipes By Tag"], "isController": false}, {"data": [1.0, 500, 1500, "Update Recipe (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Users - Sorted"], "isController": false}, {"data": [1.0, 500, 1500, "Get Comments By Post Id"], "isController": false}, {"data": [1.0, 500, 1500, "Mock 200 OK - PUT"], "isController": false}, {"data": [0.975, 500, 1500, "Add New Todo"], "isController": false}, {"data": [1.0, 500, 1500, "Generate Identicon"], "isController": false}, {"data": [0.95, 500, 1500, "Get Recipes - Field Selection"], "isController": false}, {"data": [1.0, 500, 1500, "Get Product Category List"], "isController": false}, {"data": [0.925, 500, 1500, "Get Todos By User Id"], "isController": false}, {"data": [1.0, 500, 1500, "Get All Products"], "isController": false}, {"data": [1.0, 500, 1500, "Update Product (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Comments - Paginated"], "isController": false}, {"data": [0.0, 500, 1500, "Get Products - Simulate Delay (perf testing)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Users - Paginated"], "isController": false}, {"data": [1.0, 500, 1500, "Generate Sized Image"], "isController": false}, {"data": [1.0, 500, 1500, "Delete Post"], "isController": false}, {"data": [1.0, 500, 1500, "Get Users - Field Selection"], "isController": false}, {"data": [1.0, 500, 1500, "Delete Comment"], "isController": false}, {"data": [1.0, 500, 1500, "Search Recipes"], "isController": false}, {"data": [1.0, 500, 1500, "Update Post (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Get Todos - Paginated"], "isController": false}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 2160, 0, 0.0, 80.01064814814812, 11, 2087, 50.0, 63.0, 84.0, 1326.7599999999893, 9.135780538249737, 58.67352864632898, 5.158454641484057], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Get User By Id", 20, 0, 0.0, 49.74999999999999, 45, 62, 48.0, 55.60000000000001, 61.699999999999996, 62.0, 0.16506008186980062, 0.4009235240533804, 0.08688221106232669], "isController": false}, {"data": ["Add New Post", 20, 0, 0.0, 48.65, 42, 61, 49.0, 53.900000000000006, 60.64999999999999, 61.0, 0.16524282433035345, 0.18750380833071698, 0.11376581167275311], "isController": false}, {"data": ["Delete Recipe", 20, 0, 0.0, 47.99999999999999, 42, 53, 48.0, 52.900000000000006, 53.0, 53.0, 0.16508733119820385, 0.30371877269950803, 0.09076578853963747], "isController": false}, {"data": ["Get Quote By Id", 20, 0, 0.0, 54.0, 41, 180, 47.5, 58.40000000000001, 173.94999999999993, 180.0, 0.16556702567116732, 0.1861901449332351, 0.08731073619377965], "isController": false}, {"data": ["Add New Product", 20, 0, 0.0, 49.4, 42, 53, 50.5, 53.0, 53.0, 53.0, 0.16582372937567366, 0.19664038533289113, 0.1883330051405356], "isController": false}, {"data": ["Get Recipes - Paginated", 20, 0, 0.0, 107.80000000000001, 43, 928, 49.5, 292.2000000000005, 897.3999999999995, 928.0, 0.16478808252587174, 1.5589210088326413, 0.08931385332212775], "isController": false}, {"data": ["Update User (PUT)", 20, 0, 0.0, 53.74999999999999, 42, 105, 51.5, 68.20000000000002, 103.19999999999997, 105.0, 0.1650846058605035, 0.40041883770119685, 0.09447224515063969], "isController": false}, {"data": ["Update User (PATCH)", 20, 0, 0.0, 50.44999999999999, 43, 67, 49.0, 63.90000000000002, 66.9, 67.0, 0.1650709805216243, 0.4001036852096402, 0.09768849042588314], "isController": false}, {"data": ["Login (alias: /user/login)", 20, 0, 0.0, 51.150000000000006, 41, 66, 50.0, 63.7, 65.9, 66.0, 0.1657302905251993, 0.4702111455692007, 0.10487619947297767], "isController": false}, {"data": ["Get All Posts", 20, 0, 0.0, 35.6, 12, 206, 22.5, 106.00000000000017, 201.39999999999992, 206.0, 0.16500969431954127, 2.5315613268842045, 0.08653340414999382], "isController": false}, {"data": ["Get Recipes - Sorted", 20, 0, 0.0, 185.05, 46, 1021, 57.5, 793.3000000000002, 1009.8999999999999, 1021.0, 0.16509414493614985, 4.638428022564242, 0.09044708526287115], "isController": false}, {"data": ["Update Todo (PUT)", 20, 0, 0.0, 170.6, 42, 1294, 49.5, 546.0, 1256.6499999999996, 1294.0, 0.1650696181114385, 0.18308380739264285, 0.09446366817705368], "isController": false}, {"data": ["Update Recipe (PUT)", 20, 0, 0.0, 49.20000000000002, 43, 59, 50.0, 54.800000000000004, 58.8, 59.0, 0.1650955077512341, 0.29402800535734924, 0.10624798789849929], "isController": false}, {"data": ["Get All Users", 20, 0, 0.0, 14.05, 12, 17, 14.0, 15.900000000000002, 16.95, 17.0, 0.16513640266860427, 6.934987088397516, 0.0865998517900786], "isController": false}, {"data": ["Delete User", 20, 0, 0.0, 64.35, 42, 322, 50.0, 63.800000000000004, 309.0999999999998, 322.0, 0.16496886212727346, 0.40968341444302386, 0.09037844888027385], "isController": false}, {"data": ["Get Random Quote", 20, 0, 0.0, 47.70000000000001, 40, 54, 48.5, 52.900000000000006, 53.95, 54.0, 0.16556428447255359, 0.18832128939395193, 0.08811770999759931], "isController": false}, {"data": ["Update Comment (PUT)", 20, 0, 0.0, 48.30000000000001, 41, 57, 48.0, 55.60000000000001, 56.95, 57.0, 0.16517186132170525, 0.19070575355532432, 0.09968379911798227], "isController": false}, {"data": ["Generate 2FA TOTP Code", 20, 0, 0.0, 46.550000000000004, 41, 52, 46.5, 51.800000000000004, 52.0, 52.0, 0.16555743187311678, 0.1756622555958412, 0.08989251183735637], "isController": false}, {"data": ["Get Product Categories", 20, 0, 0.0, 53.3, 43, 101, 51.5, 63.0, 99.09999999999997, 101.0, 0.16584022952287766, 0.5791694695392958, 0.0892362953780328], "isController": false}, {"data": ["Get All Todos", 20, 0, 0.0, 49.5, 42, 62, 49.0, 57.7, 61.8, 62.0, 0.16514731140177039, 0.5689679686467829, 0.08660557248315498], "isController": false}, {"data": ["Get All Quotes", 20, 0, 0.0, 90.20000000000002, 41, 434, 49.0, 211.9000000000001, 423.09999999999985, 434.0, 0.16558210388621197, 0.7992408836702929, 0.08699528504959184], "isController": false}, {"data": ["Update Product (PUT)", 20, 0, 0.0, 48.55, 39, 136, 41.5, 57.900000000000006, 132.09999999999994, 136.0, 0.16582785410465395, 0.25581861438390807, 0.09651699320934938], "isController": false}, {"data": ["Get Todo By Id", 20, 0, 0.0, 46.5, 41, 52, 46.0, 51.900000000000006, 52.0, 52.0, 0.165144584083365, 0.18314276336432547, 0.0869266902548181], "isController": false}, {"data": ["Get Caller IP Address", 20, 0, 0.0, 49.45, 40, 68, 51.0, 61.90000000000002, 67.75, 68.0, 0.16577699678392624, 0.18146429267099895, 0.08645011355724279], "isController": false}, {"data": ["Get Products - Field Selection", 20, 0, 0.0, 51.55, 43, 69, 51.5, 60.60000000000001, 68.6, 69.0, 0.16578524179777515, 0.5335322022289826, 0.0919590013097034], "isController": false}, {"data": ["Get Recipes By Meal Type", 20, 0, 0.0, 52.49999999999999, 46, 61, 51.5, 57.900000000000006, 60.849999999999994, 61.0, 0.16509141937347804, 4.044062641875438, 0.08963948161294318], "isController": false}, {"data": ["Get All Recipes", 20, 0, 0.0, 289.15000000000003, 45, 1113, 54.0, 1026.3000000000004, 1109.3999999999999, 1113.0, 0.16476636129967706, 4.5793624211181045, 0.08672760619191985], "isController": false}, {"data": ["Get Products By Category", 20, 0, 0.0, 50.00000000000001, 43, 56, 50.5, 54.900000000000006, 55.95, 56.0, 0.16581960485188163, 1.3729021229054912, 0.09003486357192012], "isController": false}, {"data": ["Mock 200 OK - PATCH", 20, 0, 0.0, 47.65, 41, 53, 48.0, 52.0, 52.95, 53.0, 0.16562598340427648, 0.1735190966758865, 0.09575252165559732], "isController": false}, {"data": ["Get Posts - Sorted", 20, 0, 0.0, 52.3, 44, 62, 52.0, 60.60000000000001, 61.95, 62.0, 0.16523190297582657, 2.195543114683333, 0.09036119693990516], "isController": false}, {"data": ["Get Product By Id", 20, 0, 0.0, 13.85, 11, 32, 12.0, 16.900000000000002, 31.24999999999999, 32.0, 0.16586636147256154, 0.4214447193333831, 0.08779254679504724], "isController": false}, {"data": ["Add New User", 20, 0, 0.0, 62.35, 43, 123, 55.5, 87.30000000000001, 121.24999999999997, 123.0, 0.16498519257896604, 0.2929856674269734, 0.1019879168969585], "isController": false}, {"data": ["Test Route - PUT", 20, 0, 0.0, 50.55, 43, 64, 51.0, 59.800000000000004, 63.8, 64.0, 0.16574814569262006, 0.17355805587784362, 0.09549941988149008], "isController": false}, {"data": ["Get User's Todos", 20, 0, 0.0, 48.39999999999999, 41, 63, 48.0, 52.900000000000006, 62.49999999999999, 63.0, 0.16498383158450472, 0.19747307927885566, 0.08780877755229988], "isController": false}, {"data": ["Get User's Posts", 20, 0, 0.0, 47.45, 41, 53, 47.0, 52.0, 52.95, 53.0, 0.16498791463525297, 0.26543075250987863, 0.08781095066036412], "isController": false}, {"data": ["Filter Users", 20, 0, 0.0, 52.25, 44, 77, 50.5, 57.0, 75.99999999999999, 77.0, 0.1650491846570278, 5.3162439086535285, 0.09203426214761999], "isController": false}, {"data": ["Get All Carts", 20, 0, 0.0, 50.80000000000002, 43, 58, 52.0, 55.0, 57.849999999999994, 58.0, 0.1659186500858629, 5.043748729685335, 0.08701007333604334], "isController": false}, {"data": ["Get Posts - Field Selection", 20, 0, 0.0, 49.400000000000006, 43, 63, 48.5, 55.7, 62.64999999999999, 63.0, 0.16523736347262843, 0.7163217207612486, 0.09149373543845735], "isController": false}, {"data": ["Update Post (PUT)", 20, 0, 0.0, 52.3, 41, 151, 48.0, 53.0, 146.09999999999994, 151.0, 0.16524418960118317, 0.24022535434550907, 0.09940470780696174], "isController": false}, {"data": ["Get Posts - Paginated", 20, 0, 0.0, 49.45, 44, 56, 49.0, 54.900000000000006, 55.95, 56.0, 0.16523190297582657, 0.9875026592009385, 0.08923168197815634], "isController": false}, {"data": ["Get Recipe By Id", 20, 0, 0.0, 83.64999999999999, 42, 752, 47.0, 67.30000000000004, 717.8499999999996, 752.0, 0.16510095923657317, 0.2947471324027143, 0.0872261903779161], "isController": false}, {"data": ["Get Products - Paginated", 20, 0, 0.0, 51.600000000000016, 45, 65, 52.0, 54.900000000000006, 64.5, 65.0, 0.16578111918833566, 2.682926189583143, 0.09001396705929161], "isController": false}, {"data": ["Get Posts By User Id", 20, 0, 0.0, 47.0, 41, 52, 48.0, 51.0, 51.95, 52.0, 0.16524555489457332, 0.26578069229625223, 0.08778670103774208], "isController": false}, {"data": ["Get Carts - Paginated", 20, 0, 0.0, 49.75, 43, 55, 50.5, 53.0, 54.9, 55.0, 0.16591314446887054, 1.843045517234228, 0.0895995789953959], "isController": false}, {"data": ["Get Recipe Tags", 20, 0, 0.0, 48.150000000000006, 41, 55, 48.0, 53.900000000000006, 54.95, 55.0, 0.16509414493614985, 0.3239488920119198, 0.0877062644973296], "isController": false}, {"data": ["Get Authenticated User (alias: /user/me)", 20, 0, 0.0, 63.75, 52, 84, 64.0, 75.80000000000001, 83.6, 84.0, 0.16571106618499984, 0.40244000482633485, 0.08722486784542473], "isController": false}, {"data": ["Get Products - Sorted", 20, 0, 0.0, 52.89999999999999, 45, 62, 55.0, 59.800000000000004, 61.9, 62.0, 0.16576875259013676, 6.901476054185661, 0.09114043721508495], "isController": false}, {"data": ["Generate Square Image", 20, 0, 0.0, 62.800000000000004, 50, 84, 60.5, 80.30000000000001, 83.85, 84.0, 0.16547250674300465, 0.5182731418471695, 0.08742248647262257], "isController": false}, {"data": ["Get Authenticated User (me)", 20, 0, 0.0, 51.95, 42, 72, 52.5, 59.0, 71.35, 72.0, 0.16572342417739033, 0.4023890973666548, 0.08723137268712246], "isController": false}, {"data": ["Delete Product", 20, 0, 0.0, 49.35, 42, 56, 49.5, 53.0, 55.849999999999994, 56.0, 0.16593241572707434, 0.42620648422397556, 0.09139246334967767], "isController": false}, {"data": ["Get Random Todo", 20, 0, 0.0, 51.25000000000001, 42, 105, 47.0, 73.70000000000005, 103.54999999999998, 105.0, 0.16514594773130756, 0.1805074238264316, 0.08773378473225713], "isController": false}, {"data": ["Delete Cart", 20, 0, 0.0, 104.75000000000003, 42, 741, 49.0, 406.80000000000075, 726.0999999999998, 741.0, 0.16582785410465395, 0.3443680974155729, 0.09084904897725671], "isController": false}, {"data": ["Test Route - PATCH", 20, 0, 0.0, 52.05, 44, 67, 51.0, 64.7, 66.9, 67.0, 0.16576875259013676, 0.1744295223787816, 0.0958350600911728], "isController": false}, {"data": ["Get All Comments", 20, 0, 0.0, 49.0, 41, 68, 48.0, 51.900000000000006, 67.19999999999999, 68.0, 0.1652264428399121, 0.8300127766510251, 0.0871311319663599], "isController": false}, {"data": ["Add New Cart", 20, 0, 0.0, 105.65, 42, 784, 48.0, 343.6000000000004, 762.9499999999997, 784.0, 0.16588287010541855, 0.26678144983702007, 0.11744636799455904], "isController": false}, {"data": ["Generate Image With Background Color", 20, 0, 0.0, 72.55000000000001, 52, 117, 67.5, 99.9, 116.14999999999999, 117.0, 0.1654533421575116, 1.1788308265428524, 0.0891896922567836], "isController": false}, {"data": ["Get User's Carts", 20, 0, 0.0, 52.15, 42, 89, 48.0, 84.60000000000008, 88.95, 89.0, 0.1649960813430681, 0.34019162748009735, 0.08781529719919151], "isController": false}, {"data": ["Generate Image - Custom Format", 20, 0, 0.0, 68.15, 60, 91, 65.0, 85.4, 90.75, 91.0, 0.16556017284482044, 0.42167723319978145, 0.09248087780003642], "isController": false}, {"data": ["Test Route - POST", 20, 0, 0.0, 50.05, 44, 59, 49.5, 54.900000000000006, 58.8, 59.0, 0.1657522666622466, 0.17371614509953423, 0.09436872213290017], "isController": false}, {"data": ["Test Route - DELETE", 20, 0, 0.0, 50.800000000000004, 43, 62, 50.0, 61.900000000000006, 62.0, 62.0, 0.1657879903179814, 0.1741583410010279, 0.09034150253655626], "isController": false}, {"data": ["Get Post By Id", 20, 0, 0.0, 47.25, 40, 56, 47.0, 54.60000000000001, 55.95, 56.0, 0.16524418960118317, 0.2415728045243859, 0.08697911933109152], "isController": false}, {"data": ["Test Route - GET", 20, 0, 0.0, 50.2, 41, 62, 51.0, 60.0, 61.9, 62.0, 0.16573303722364016, 0.17393067231678214, 0.08675088667174914], "isController": false}, {"data": ["Search Products", 20, 0, 0.0, 54.5, 45, 74, 54.5, 59.900000000000006, 73.29999999999998, 74.0, 0.16584022952287766, 6.2106842049619395, 0.08988410877460655], "isController": false}, {"data": ["Create Custom Mock Response", 20, 0, 0.0, 68.79999999999998, 50, 211, 58.5, 89.60000000000002, 204.99999999999991, 211.0, 0.16549578399490272, 0.1771079637605607, 0.10553588569206199], "isController": false}, {"data": ["Delete Todo", 20, 0, 0.0, 106.99999999999999, 41, 543, 50.5, 412.30000000000047, 537.55, 543.0, 0.16490493230652528, 0.19218510372520242, 0.0903434248280866], "isController": false}, {"data": ["Get Quotes - Paginated", 20, 0, 0.0, 83.7, 43, 491, 52.0, 195.80000000000015, 476.5999999999998, 491.0, 0.165569766960553, 0.38491737033817625, 0.08957583095326793], "isController": false}, {"data": ["Mock 200 OK - GET", 20, 0, 0.0, 48.49999999999999, 41, 84, 47.0, 59.10000000000002, 82.79999999999998, 84.0, 0.1656136399393854, 0.17332017308695544, 0.08733531793678527], "isController": false}, {"data": ["Get Post Tags", 20, 0, 0.0, 51.5, 42, 74, 51.5, 59.500000000000014, 73.29999999999998, 74.0, 0.16522507786231794, 2.4515835661974275, 0.08745311738415656], "isController": false}, {"data": ["Search Posts", 20, 0, 0.0, 47.55, 43, 57, 46.5, 51.900000000000006, 56.75, 57.0, 0.16523872865322176, 0.2516179195204772, 0.08907400216462734], "isController": false}, {"data": ["Get Comments For Post", 20, 0, 0.0, 48.15, 43, 59, 47.5, 51.900000000000006, 58.64999999999999, 59.0, 0.16522371290727644, 0.24058282922890092, 0.08842050261053466], "isController": false}, {"data": ["Search Users", 20, 0, 0.0, 49.29999999999999, 42, 89, 47.0, 53.0, 87.19999999999997, 89.0, 0.16505463308355064, 0.174741921607302, 0.08897476314660152], "isController": false}, {"data": ["Update Comment (PATCH)", 20, 0, 0.0, 47.45000000000001, 42, 52, 47.5, 52.0, 52.0, 52.0, 0.16516640515319184, 0.1900542726484433, 0.09435776075646213], "isController": false}, {"data": ["Get Cart By Id", 20, 0, 0.0, 47.85, 41, 60, 47.0, 53.7, 59.699999999999996, 60.0, 0.1659048867284386, 0.332482141894302, 0.0873268886197543], "isController": false}, {"data": ["Get Comment By Id", 20, 0, 0.0, 46.2, 40, 52, 47.0, 50.7, 51.95, 52.0, 0.16520187669331923, 0.18980469524383797, 0.08744083707790921], "isController": false}, {"data": ["Add New Recipe", 20, 0, 0.0, 49.900000000000006, 42, 70, 48.5, 56.900000000000006, 69.35, 70.0, 0.16509278214356468, 0.22094863602407053, 0.16589889924387505], "isController": false}, {"data": ["Add New Comment", 20, 0, 0.0, 48.49999999999999, 42, 67, 47.5, 53.0, 66.29999999999998, 67.0, 0.16518413901897142, 0.18908260600692123, 0.10485321324446427], "isController": false}, {"data": ["Get Post Tag List", 20, 0, 0.0, 48.199999999999996, 44, 54, 47.5, 52.900000000000006, 53.95, 54.0, 0.1652469202105246, 0.43808184989796, 0.08811017425287736], "isController": false}, {"data": ["Get Carts By User Id", 20, 0, 0.0, 49.25, 43, 56, 48.0, 54.0, 55.9, 56.0, 0.16589387768644398, 0.3421399221542979, 0.08813112252092337], "isController": false}, {"data": ["Login (get access + refresh token)", 20, 0, 0.0, 75.75, 43, 279, 66.0, 97.30000000000001, 269.9499999999999, 279.0, 0.16539313949257387, 0.46950492923241044, 0.04264041877542919], "isController": false}, {"data": ["Update Cart", 20, 0, 0.0, 119.70000000000003, 43, 888, 52.0, 432.0000000000007, 866.7499999999998, 888.0, 0.1658388543851939, 0.3736070831847694, 0.10737418013416362], "isController": false}, {"data": ["Mock 200 OK - DELETE", 20, 0, 0.0, 46.14999999999999, 40, 52, 46.0, 52.0, 52.0, 52.0, 0.16562049719273259, 0.17341630575199987, 0.09089718693585519], "isController": false}, {"data": ["Generate Image With Text + Colors", 20, 0, 0.0, 65.25, 53, 111, 62.0, 78.80000000000001, 109.39999999999998, 111.0, 0.16550126194712236, 1.032540392651744, 0.09309445984525633], "isController": false}, {"data": ["Update Todo (PATCH)", 20, 0, 0.0, 116.4, 42, 548, 51.0, 486.6000000000007, 546.6, 548.0, 0.1648954150829836, 0.18303552104889972, 0.09484706980847397], "isController": false}, {"data": ["Mock 201 Created - POST", 20, 0, 0.0, 48.199999999999996, 41, 53, 49.5, 52.0, 52.95, 53.0, 0.16560404073859403, 0.1749354402997433, 0.09557811335596589], "isController": false}, {"data": ["Refresh Token", 20, 0, 0.0, 51.0, 42, 63, 50.5, 62.60000000000001, 63.0, 63.0, 0.16571930464179774, 0.4423604954178612, 0.1584367180120312], "isController": false}, {"data": ["Get Posts By Tag", 20, 0, 0.0, 51.74999999999999, 43, 67, 50.5, 61.900000000000006, 66.75, 67.0, 0.16525238169995124, 2.367837471184116, 0.0885972241731184], "isController": false}, {"data": ["Get Recipes By Tag", 20, 0, 0.0, 48.14999999999999, 41, 56, 47.0, 55.7, 56.0, 56.0, 0.1650955077512341, 0.30167012163411533, 0.08851311890178469], "isController": false}, {"data": ["Update Recipe (PATCH)", 20, 0, 0.0, 47.99999999999999, 42, 53, 47.5, 52.0, 52.95, 53.0, 0.1650955077512341, 0.29456005142725067, 0.09447848392795233], "isController": false}, {"data": ["Get Users - Sorted", 20, 0, 0.0, 54.1, 48, 68, 53.5, 58.900000000000006, 67.55, 68.0, 0.16506280639783438, 6.907249790576564, 0.09091349883630721], "isController": false}, {"data": ["Get Comments By Post Id", 20, 0, 0.0, 47.5, 40, 61, 47.0, 51.900000000000006, 60.55, 61.0, 0.16519368960105724, 0.24037779022466343, 0.08824311348806477], "isController": false}, {"data": ["Mock 200 OK - PUT", 20, 0, 0.0, 49.099999999999994, 40, 73, 47.0, 57.900000000000006, 72.24999999999999, 73.0, 0.16559718484785757, 0.1733191238873939, 0.09541244048851169], "isController": false}, {"data": ["Add New Todo", 20, 0, 0.0, 84.4, 42, 741, 49.0, 67.10000000000002, 707.3499999999996, 741.0, 0.1651404932746534, 0.1816787331040633, 0.10530931846518427], "isController": false}, {"data": ["Generate Identicon", 20, 0, 0.0, 53.1, 43, 70, 53.5, 61.900000000000006, 69.6, 70.0, 0.16558210388621197, 0.39388813169572634, 0.08845059650952924], "isController": false}, {"data": ["Get Recipes - Field Selection", 20, 0, 0.0, 128.70000000000002, 43, 912, 49.5, 696.0000000000015, 904.6999999999999, 912.0, 0.16509959633148696, 0.5692953317057265, 0.09190114248920661], "isController": false}, {"data": ["Get Product Category List", 20, 0, 0.0, 47.599999999999994, 40, 58, 47.0, 52.900000000000006, 57.75, 58.0, 0.1658292290599141, 0.22476014356665508, 0.0897162040031176], "isController": false}, {"data": ["Get Todos By User Id", 20, 0, 0.0, 166.59999999999997, 41, 1378, 48.0, 548.0, 1336.4999999999995, 1378.0, 0.16514322045794216, 0.19720422849215982, 0.08773233586828177], "isController": false}, {"data": ["Get All Products", 20, 0, 0.0, 18.249999999999996, 13, 41, 15.0, 33.800000000000004, 40.64999999999999, 41.0, 0.16581823005621238, 7.31703707177442, 0.08744320725620575], "isController": false}, {"data": ["Update Product (PATCH)", 20, 0, 0.0, 47.75, 42, 53, 48.0, 52.0, 52.95, 53.0, 0.16594618365264144, 0.2584968335393832, 0.09528941014429021], "isController": false}, {"data": ["Get Comments - Paginated", 20, 0, 0.0, 47.7, 41, 55, 47.5, 53.800000000000004, 54.95, 55.0, 0.16521006459713525, 0.3938904801830527, 0.08970390226172578], "isController": false}, {"data": ["Get Products - Simulate Delay (perf testing)", 20, 0, 0.0, 2056.25, 2045, 2087, 2055.0, 2066.8, 2086.0, 2087.0, 0.1630882388916523, 7.192231151586441, 0.0877554879192387], "isController": false}, {"data": ["Get Users - Paginated", 20, 0, 0.0, 54.900000000000006, 43, 90, 52.0, 80.00000000000004, 89.6, 90.0, 0.1650886939007982, 2.437420099651663, 0.08915434348353653], "isController": false}, {"data": ["Generate Sized Image", 20, 0, 0.0, 82.09999999999998, 52, 258, 72.0, 148.4000000000001, 252.74999999999994, 258.0, 0.16546155500769397, 1.1758354128058972, 0.08806303464764963], "isController": false}, {"data": ["Delete Post", 20, 0, 0.0, 46.44999999999999, 41, 52, 47.0, 51.0, 51.95, 52.0, 0.16523463317911433, 0.25054669427461995, 0.09052405196629212], "isController": false}, {"data": ["Get Users - Field Selection", 20, 0, 0.0, 52.1, 41, 115, 50.0, 54.800000000000004, 111.99999999999996, 115.0, 0.16506553101581328, 0.46710804931745403, 0.0913985899277013], "isController": false}, {"data": ["Delete Comment", 20, 0, 0.0, 47.15, 40, 52, 47.0, 51.900000000000006, 52.0, 52.0, 0.16516367720410927, 0.19911578076999306, 0.09096905658507581], "isController": false}, {"data": ["Search Recipes", 20, 0, 0.0, 48.5, 42, 63, 47.0, 53.900000000000006, 62.55, 63.0, 0.16510095923657317, 0.17483127455876768, 0.08932219864947415], "isController": false}, {"data": ["Update Post (PATCH)", 20, 0, 0.0, 48.300000000000004, 42, 59, 47.0, 54.800000000000004, 58.8, 59.0, 0.16523736347262843, 0.23965065464977942, 0.09407556924271716], "isController": false}, {"data": ["Get Todos - Paginated", 20, 0, 0.0, 47.349999999999994, 40, 55, 47.0, 53.900000000000006, 54.95, 55.0, 0.16514731140177039, 0.3096350812111904, 0.08918599922380764], "isController": false}]}, function(index, item){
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
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 2160, 0, "", "", "", "", "", "", "", "", "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
