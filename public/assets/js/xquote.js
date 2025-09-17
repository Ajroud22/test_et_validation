
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
function XQuote(var_name, holder) {
    //::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    //::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

    var µ = this;

    µ.holder = (holder ? holder : null);
    µ.V = var_name;

    µ.product_id = null;
    µ.subscriber_id = null;
    µ.product = null;
    µ.subscriber = null;

    µ.MD_XQuote = null;


    µ.is_group = 0;


    µ.DT_Product    = null;
    µ.DT_Subscriber = null;

    // product state
    µ.LC_PRODUCT_CREATED = 1;
    µ.LC_PRODUCT_VALIDATED = 2;
    µ.LC_PRODUCT_ACTIVATED = 3;


    µ.LB = {

        IND_PRICE_AGE_INSURED_TYPE: 'IND_PRICE_AGE_INSURED_TYPE',
        IND_PRICE_AGE_INSURED_NB:   'IND_PRICE_AGE_INSURED_NB',
        IND_PRICE_INSURED_NB:       'IND_PRICE_INSURED_NB',
        IND_PRICE_UNIQUE:           'IND_PRICE_UNIQUE',

        GRP_PRICE_AGE_EMPLOYEES_NB: 'GRP_PRICE_AGE_EMPLOYEES_NB',
        GRP_PRICE_AGE_INSURED_NB:   'GRP_PRICE_AGE_INSURED_NB',
        GRP_PRICE_EMPLOYEES_NB:     'GRP_PRICE_EMPLOYEES_NB',
        GRP_PRICE_INSURED_NB:       'GRP_PRICE_INSURED_NB',
        GRP_PRICE_UNIQUE:           'GRP_PRICE_UNIQUE',

    };

    µ.holder_main       = 'xq-main';
    µ.holder_details = 'xq-details';
    µ.holder_sub_select = 'xq-subscriber-select';
    µ.holder_prd_select = 'xq-product-select';


    µ.view_details = false;


    µ.log = function (s) { console.log('[XQuote] ' + s); }
    µ.v = function () { return µ.V; }

    µ._f_labels = function (l) {
    //...............................
        µ.LB = l;
        }


    µ._f_init = function (product_id) {
    //...................................................
        µ.product_id = product_id;
        }

    µ._f_quote_start = function( is_group ){
    //............................................

        µ.is_group = is_group;

        µ.view_details = false;

        $('#' + µ.holder_details).hide();
        $('#' + µ.holder_sub_select).hide();
        $('#' + µ.holder_prd_select).hide();

        if(is_group){
            $('.per_moral').show();
            $('.per_indiv').hide();
            }
        else{
            $('.per_moral').hide();
            $('.per_indiv').show();
            }

        µ.MD_XQuote.show();

    }



    µ._f_Subscriber = function () {
    //...................................................

        µ.log('HOLLA !!! signature de lina');
        $('#' + µ.holder_details).hide();

        $('#' + µ.holder_prd_select).hide();
        $('#' + µ.holder_sub_select).show();
        µ.DT_Subscriber.draw();
        }

    µ._f_Product = function () {
    //...................................................

        $('#' + µ.holder_details).hide();
        $('#' + µ.holder_sub_select).hide();
        $('#' + µ.holder_prd_select).show();
        µ.DT_Product.draw();
        }



    µ._f_render_modal = function( ){
    //................................

        var modalHtml = '\
<div class="modal fade show" id="md-XQuote" data-bs-backdrop="static" tabindex="-1" aria-labelledby="md-PolicyCreate-title"  aria-hidden="true">\
  <div class="modal-dialog modal-fullscreen _modal-dialog-scrollable">\
    <div class="modal-content">\
        <div class="modal-header">\
            <h1 class="modal-title fs-3" id="md-PolicyCreate-tit-header"><i class="fa-solid fa-file-contract"></i> Quotation</h1>\
            <div class="ms-auto">\
                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal"><i class="fa-solid fa-xmark"></i> Cancel</button>\
                <button onclick="'+µ.V+'f_create_go();" type="button" class="btn btn-primary" id="xquote-save"> <i class="fa-solid fa-check"></i> Create Policy</button>\
            </div>\
        </div>\
        <div class="modal-body">\
        <form id="form-md-PolicyCreate">\
            <div class="container _mt-3">\
                    <h5 class="fw-bolder" id="md-PolicyCreate-tit-body"></h5>\
                    <p id="md-PolicyCreate-tit-body"></p>\
                    <div class="container-fluid _m-1" id="div-xquote">\
                    </div>\
            </div>\
        </form>\
        </div>\
        <div class="modal-footer justify-content-center">\
        </div>\
    </div>\
  </div>\
</div>\
';

    document.body.insertAdjacentHTML('beforeend', modalHtml);

        µ.MD_XQuote = new bootstrap.Modal('#md-XQuote', { keyboard: false });
    }

    µ._f_render_init = function( ){
    //................................

        µ._f_render_modal();
    var html = '\
            <div class="row mb-2" id="' + µ.holder_main + '">\
                                \
                                <!-- subscriber -->\
                                <div class="col-sm-6 wall-policy">\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col"><h5 class="mb-8 text-light-emphasis"><i class="fa-regular fa-id-card _fa-2xl"></i> Subscriber</h5></div>\
                                                <div class="col text-end"><a href="javascript:void(0)" onclick="'+ µ.V +'.f_Subscriber();" class="btn btn-outline-primary btn-sm">Select subscriber <i class="fa-solid fa-right-long"></i> </a></div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-secondary" id="xquote-sub">New subscriber</div>\
                                        </div>\
                                    </div>\
                                </div>\
                                \
                                <!-- PRODUCT -->\
                                <div class="col-sm-6 wall-policy">\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col"><h5 class="mb-8 text-light-emphasis"><i class="fa-solid fa-hand-holding-droplet _fa-2xl"></i> Product</h5></div>\
                                                <div class="col text-end"><a href="javascript:void(0)" onclick="'+ µ.V +'.f_Product();" class="btn btn-outline-primary btn-sm"> Select product <i class="fa-solid fa-right-long"></i> </a></div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-secondary" id="xquote-prd">New product</div>\
                                        </div>\
                                    </div>\
                                </div>\
            </div>\
                                \
            <div class="row mb-2" id="' + µ.holder_details + '" style="display:none;">\
                                <!-- price -->\
                                <div class="col-sm-12 mt-5 wall-policy" id="div-policy-price">\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col-sm-6">\
                                                    <h5 class="mb-8 text-light-emphasis"><i class="fa-solid fa-people-group"></i> Price</h5>\
                                                </div>\
                                                <div class="col-sm-6 text-end">\
                                                        <a href="javascript:void(0)" onclick="'+ µ.V +'.f_quote();" class="btn btn-outline-primary btn-sm"> Quote <i class="fa-solid fa-right-long"></i> </a>\
                                                        <span class="ms-5 fs-3 fw-bold text-primary" id="xq-price-main"></span>\
                                                </div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-primary-emphasis fw-bold" id="xquote-price">Price information</div>\
                                            <div calss="text-center" id="xquote-inputs"></div>\
                                        </div>\
                                    </div>\
                                </div>\
                                \
                                <!-- beneficiaries -->\
                                <div class="col-sm-12 mt-3 wall-policy" id="div-policy-benef">\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col"><h5 class="mb-8 text-light-emphasis"><i class="fa-solid fa-people-group"></i> Beneficiaries</h5></div>\
                                                <div class="col text-end"><span class="fs-5 text-primary-emphasis" id="xq-price-base"></span></div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-success-emphasis" id="xquote-benef">Beneficiaries</div>\
                                        </div>\
                                    </div>\
                                </div>\
                                \
                                <!-- policy taxes -->\
                                <div class="col-sm-12 mt-3 wall-policy" id="div-policy-tax">\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col"><h5 class="mb-8 text-light-emphasis"><i class="fa-solid fa-money-check-dollar"></i> Policy taxes</h5></div>\
                                                <div class="col text-end"><span class="fs-5 text-primary-emphasis" id="xq-price-taxes"></span></div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-primary-emphasis" id="xquote-tax">Taxes</div>\
                                        </div>\
                                    </div>\
                                </div>\
                                \
                                <!-- policy options -->\
                                <div class="col-sm-12 mt-3 wall-policy" id="div-policy-process-fees">\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col"><h5 class="mb-8 text-light-emphasis"><i class="fa-solid fa-comment-dollar"></i> Policy process fees</h5></div>\
                                                <div class="col text-end"><span class="fs-5 text-primary-emphasis" id="xq-price-process-fees"></span></div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-primary-emphasis" id="xquote-process-fees">process fees</div>\
                                        </div>\
                                    </div>\
                                </div>\
                                \
                                <!-- policy options -->\
                                <div class="col-sm-12 mt-3 wall-policy" id="div-policy-discount"z>\
                                    <div class="card h-100 radius-12">\
                                        <div class="card-body p-24">\
                                            <div class="row">\
                                                <div class="col"><h5 class="mb-8 text-light-emphasis"><i class="fa-solid fa-tags"></i> Discount</h5></div>\
                                                <div class="col text-end"><span class="fs-5 text-primary-emphasis" id="xq-price-discounts"></span></div>\
                                            </div>\
                                            <div class="card-text _mb-5 text-primary-emphasis" id="xquote-discount">Discount</div>\
                                        </div>\
                                    </div>\
                                </div>\
                                \
                            </div>\
            </div>\
            \
            \
            <!-- SELECT SUBSCRIBER -->\
            <div id="'+ µ.holder_sub_select+'" style="display:none;">\
                    <div class="row">\
                        <div class="col-sm-6"><a href="#!" onclick="'+µ.V+'.f_back()"><i class="fa-solid fa-arrow-left-long"></i>Back</a></div>\
                        <div class="col-sm-6 text-end"><button onclick="_x_.fdt_reload('+µ.V+'.DT_Subscriber);" class="btn btn-sm btn-info" type="button"><i class="fa-solid fa-rotate-right"></i></button></div>\
                    </div>\
                    \
                    <table width="100%" id="DT_holder_Subscriber" class="table table-responsive table-hover _table-sm _table-striped">\
                        <thead>\
                            <tr>\
                                <!--<th>#</th>-->\
								<th>#</th>\
								<th><i class="text-secondary fa-solid fa-people-group fa-lg"></i></th>\
								<th>org</th>\
								<th><span class="per_indiv">Name</span> <span class="per_moral">Legal name</span></th>\
								<th><span class="per_indiv">firstname</span> <span class="per_moral">Detail</span></th>\
								<th>Contact</th>\
								<th><small>State</small></th>\
								<th>Update</th>\
								<th>by</th>\
								<th><i class="fa-solid fa-computer-mouse"></i></th>\
                            </tr>\
                        </thead>\
                        <tbody>\
                        </tbody>\
                    </table>            \
            </div>\
            <!-- //SELECT SUBSCRIBER -->\
            \
            \
            <!-- SELECT product -->\
            <div id="'+ µ.holder_prd_select+'" style="display:none;">\
                    <div class="row">\
                        <div class="col-sm-6"><a href="#!" onclick="'+µ.V+'.f_back()"><i class="fa-solid fa-arrow-left-long"></i>Back</a></div>\
                        <div class="col-sm-6 text-end"><button onclick="_x_.fdt_reload('+µ.V+'.DT_Product);" class="btn btn-sm btn-info" type="button"><i class="fa-solid fa-rotate-right"></i></button></div>\
                    </div>\
                    <table width="100%" id="DT_holder_Product" class="table table-responsive table-hover _table-sm _table-striped">\
                        <thead>\
                            <tr>\
                                <!--<th>#</th>-->\
								<th>#</th>\
								<th>org</th>\
								<th>Name</th>\
								<th>Family</th>\
								<th>Company</th>\
								<th>Geo. zone</th>\
								<th>State</th>\
								<th>Updated</th>\
								<th>by</th>\
								<th><i class="fa-solid fa-computer-mouse"></i></th>\
                            </tr>\
                        </thead>\
                        <tbody>\
                        </tbody>\
                    </table>\
            </div>\
            <!-- //SELECT product -->\
            \
            \
            ';

        $('#'+µ.holder).html( html );

        µ.fdatatable_Product();
        µ.fdatatable_Subscriber();

    }


    µ._f_view_price = function( px /* price_data */ ){
    //..............................................


        $('#xq-price-main').html(px.price_final);
        $('#xq-price-base').html(px.price_base);
        $('#xq-price-taxes').html(px.taxes);
        $('#xq-price-process-fees').html(px.process_fees);
        $('#xq-price-discounts').html(px.discounts);

    }

    µ.fdatatable_Product = function () {
    //..........................

                    µ.DT_Product = $('#DT_holder_Product').DataTable({
                        processing: true,
                        serverSide: true,
                        responsive: true,
                        drawCallback: function(settings) {/* _x_.ftoast( 'success', lbReloaded_tit_Product, lbReloaded_desc_Product ); */},
                        //--------------------
                        ajax: function (data, callback, settings) { //dt.options.ajax,

                                data['filter_type'] = 1; //FILTER_DECOMPTE;
                                _x_.fajax_get('/msajax/business/product/Product-dt', data,
                                        function (resp) { // success
                                            callback(resp.payload);
                                            }//,function (jqXHR, textStatus, errorThrown) { _x_.f_log('===== Error DT ' + errorThrown);},
                                        );
                            },
                        columnDefs: [
                                    {
                                    //"targets": [ 5 ],
                                    "orderable": false
                                    },

                                ],


                        columns: [

                {   responsivePriority:0,
                    width : 30,
                    data: 'id',
                    render : function (d, t, r, m){
                        var html = _x_.fdt_id(d); //id
                        return html;
                        }
                },

                {   responsivePriority:2,
                    visible : false,
                    data: 'org_id',
                },

                {   responsivePriority:21,
                    data: 'name',
                    render : function (d, t, r, m){
                        var html = '';
                        html = '<span class="dt_lk_open"  onclick="fopen_Product(this);"><i class="fa-solid fa-hand-holding-droplet"></i> ' + d + ' <i class="fa-regular fa-xs fa-pen-to-square"></i></span>';

                        var html2 = ''
                        if(r.main_company_id) html2 += ('<i class="fa-solid fa-building-shield"></i> ' + r.main_company_name);
                        if(r.geozone_id) html2 += ('<i class="fa-solid fa-earth-africa"></i> ' + r.geozone_name);

                        if(html2) html += '<br><span class="fs-sm">'+html2+'</span>';

                        return html;
                        }
                },

                {   responsivePriority:3, //width:140,
                    data: 'family_name',
                    render : function (d, t, r, m){
                        var html = '';

                        html = ('<span class="badge text-bg-secondary"><i class="fa-solid fa-tag"></i> ' + d + '</span>') ;

                        var html2 = ''
                        if(parseInt(r.is_auto_insurance)) html2 += '<span class="badge text-bg-primary">Auto-insurance</span>';
                        if(parseInt(r.has_base_insurance)) html2 += (html2 ? '&nbsp;': '') + '<span class="badge text-bg-warning">' + r.base_insurance_name + '</span>';
                        if( html2) html += '&nbsp;' + html2;

                        return  '<small>' + html + '</small>';
                        }
                },

                {   responsivePriority:3,
                    width:140,visible:false,
                    data: 'main_company_name',
                    render : function (d, t, r, m){
                        var html = '';

                        if(r.main_company_id)
                        html = ('<i class="fa-solid fa-building-shield"></i> ' + d) ;//if(parseInt(r.is_auto_insurance)) html += '<br><small><span class="badge text-bg-primary">Auto-insurance</span></small>';

                        return  html;
                        }
                },

                {   responsivePriority:3,
                    width:140, visible:false,
                    data: 'geozone_name',
                    render : function (d, t, r, m){
                        var html = '';

                        if(r.geozone_id) html = ('<i class="fa-solid fa-earth-africa"></i> ' + d) ;

                        return  html;
                        }
                },

                {   responsivePriority:3,
                    width:70,
                    data: 'lifecycle',
                    render : function (d, t, r, m){
                        var html = '';

                        html = µ.f_product_lc(r) ;

                        return  html;
                        }
                },

                {   responsivePriority:27,
                    width:140,
                    data: 'updated_at',
                    render : function (d, t, r, m){
                        var html = '';
                        html = '<small>' + _x_.fdt_date_sm(d) + '</small>';
                        return html;
                        }
                },

                {   responsivePriority:29,
                    visible : false,
                    data: 'updated_by',
                    render : function (d, t, r, m){
                        var html = '';
                        html = d; //updated_by
                        return html;
                        }
                },

                {   responsivePriority:31,
                    data: 'id',
                    orderable:false,
                    render : function (d, t, r, m){
                        var state = parseInt(r.lifecycle), is_suspended = parseInt(r.is_suspended);
                        var html = '<a href="#!"  class="btn btn-primary btn-sm" onclick="' + µ.V + '.f_select_product(this)"><i class="fa-solid fa-hand-pointer"></i> Select </a>';

                    return html ;

                    }
               }

                                ]
                    });

     }//fdatatable_Product

    µ.f_product_lc = function (rd) {
        //...............................

        var _lc = rd.lifecycle, is_suspended = parseInt(rd.is_suspended);
        var lc = '';
        if (is_suspended) lc = '<span class="badge text-bg-danger"><i class="fa-solid fa-ban fa-lg"></i> Suspended</span>';
        else {
            switch (_lc) {
                case PRODUCT_LC_CREATED: lc = '<span class="badge text-bg-info"><i class="fa-solid fa-hourglass-half fa-lg"></i> Created</span>'; break;
                case PRODUCT_LC_VALIDATED: lc = '<span class="badge text-bg-warning"><i class="fa-solid fa-check fa-lg"></i> Validated</span>'; break;
                case PRODUCT_LC_ACTIVATED: lc = '<span class="badge text-bg-success"><i class="fa-solid fa-heart-circle-check fa-lg"></i> Activated</span>'; break;
                //case PRODUCT_LC_SUSPENDED :     lc = '<i class="fa-solid fa-ban fa-lg"></i>'; break;
                }
            }
        return lc;
        }



    µ.fdatatable_Subscriber = function() {
    //..........................

                    µ.DT_Subscriber = $('#DT_holder_Subscriber').DataTable({
                        processing: true,
                        serverSide: true,
                        responsive: true,
                        drawCallback: function(settings) { /*  _x_.ftoast( 'success', lbReloaded_tit_Subscriber, lbReloaded_desc_Subscriber ); */ },
                        //--------------------
                        ajax: function (data, callback, settings) { //dt.options.ajax,

                                var sub_uri = '/msajax/subscriber/master/Subscriber-dt';
                                if(µ.is_group) sub_uri = '/msajax/subscriber/master/SubscriberGroup-dt';

                                _x_.fajax_get(sub_uri, data,
                                        function (resp) { // success
                                            callback(resp.payload);
                                            }//,function (jqXHR, textStatus, errorThrown) { _x_.f_log('===== Error DT ' + errorThrown);},
                                        );
                            },
                        columnDefs: [
                                    {
                                    //"targets": [ 5 ],
                                    "orderable": false
                                    },

                                ],


                        columns: [

                {   responsivePriority:0,
                    width : 30,
                    data: 'id',
                    render : function (d, t, r, m){
                        var html = '';
                        html = _x_.fdt_id(d); //id
                        return html;
                        }
                },

                {   responsivePriority:2, visible:false,
                    width : 30,
                    data: 'fid',
                    render : function (d, t, r, m){
                        var html = '';

                        var icon = '<i class="fa-solid fa-person fa-2xl"></i>';
                        if(µ.is_group) {
                            icon = '<i class="fa-regular fa-building fa-2xl"></i>';
                            }

                        html = '<div class="mt-1 '+_x_.fdt_txtcol_person(r)+'">' + icon + '</div>'; //id

                        return html;
                        }
                },

                {   responsivePriority:2,
                    visible : false,
                    data: 'org_id',
                    render : function (d, t, r, m){
                        var html = '';
                        html = d; //org_id
                        return html;
                        }
                },

                {   responsivePriority:8,
                width:300,
                    data: 'name',
                    render : function (d, t, r, m){
                        var name = d; //r.firstname + ' ' + r.lastname;
                        var is_moral = (µ.is_group);

                        var iconP = '<i class="fa-solid fa-person fa-lg"></i>';
                        if(µ.is_group) { iconP = '<i class="fa-regular fa-building fa-lg"></i>'; }

                        var html = '<a href="#!" class="fw-bold '+_x_.fdt_txtcol_person(r)+'"  onclick="fopen_Subscriber(this);">' + iconP + ' ' + name +  ((!is_moral && r.maidenname) ? (' <small><i>(' + r.maidenname + ')</i></small>') : '') + ' <i class="fa-solid fa-pen-to-square"></i></a>';

                        if(!is_moral){
                                var icon = '<img width="16" src="/assets/lib/flagkit/Assets/PNG/' + r.birth_country_code + '.png" />';
                                html += '<br><span class="fs-md">Birth ' + _x_.fdt_date_only_sm(r.birth_date) + ' at ' + r.birth_place + ' ' + icon + ' ' + r.birth_country_code + '</span>';
                                }
                        else{
                            html += '<br><span class="fs-md">Ref. ' + r.legal_code + '</span>';
                            }

                        return ''+html+'';
                        }
                },

                // firstname
                 {   responsivePriority:2,
                    data: 'firstname',
                    render : function (d, t, r, m){
                        var is_moral = µ.is_group;

                        var html = '';
                        if( is_moral) {
                            html =  '<b>' + r.commercial_name + '</b>';
                            }
                        else {
                            html = '<b>' + r.firstname + '</b>';

                            }
                        return '<span class="fs-md '+_x_.fdt_txtcol_person(r)+'">' + html + '</span>';
                        }
                },

                // contact
                {   responsivePriority:3,
                    data: 'email',
                    render : function (d, t, r, m){

                        var email = _x_.fdt_email(r.email);
                        var tel = _x_.fdt_tel(r.tel_1);

                        var icon = '<img width="16" src="/assets/lib/flagkit/Assets/PNG/' + r.country_code + '.png" />';

                        return '<span class="fs-md text-secondary">'+ email + '<br>' +  tel + ' | ' + icon + ' ' + r.city + '</span>';
                        }
                },

               {   responsivePriority:27,
                    data: 'lifecycle',
                    render : function (d, t, r, m){
                        var html = '';
                        html =  _x_.fdt_state(d) ;
                        return html;
                        }
                },

                {   responsivePriority:8,
                    data: 'updated_at',
                    render : function (d, t, r, m){
                        var html = '';
                        html = '<small>' + _x_.fdt_date_sm(d) + '</small>';
                        return html;
                        }
                },

                {   responsivePriority:10,
                    visible : false,
                    data: 'updated_by',
                    render : function (d, t, r, m){
                        var html = '';
                        html = d; //updated_by
                        return html;
                        }
                },

                {   responsivePriority:13,
                    data: 'id',
                    orderable:false,
                    render : function (d, t, r, m){
                        var state = r.state;
                        var html = '<a href="#!" class="btn btn-primary btn-sm" onclick="' + µ.V + '.f_select_subscriber(this)"><i class="fa-regular fa-hand-pointer"></i> Select <i class="fa-solid fa-angle-right"></i> </a>';

                    return html ;

                    }
               }

                                ]
                    });


     }//fdatatable_Subscriber


    µ._f_select_subscriber = function (el){
//........................................

        var row_data = _x_.fdt_row_data(µ.DT_Subscriber, el);
        µ.subscriber = row_data;

        var is_moral = µ.is_group;
        µ.subscriber.is_moral = is_moral;



        // compose sub
        var S = µ.subscriber, sub = '';
        var iconP = '<i class="fa-solid fa-person fa-lg"></i>';
        if(!S.is_moral){
        sub = '<a href="#!" class="fw-bold '+_x_.fdt_txtcol_person(S)+'">' + iconP + ' <u>' + S.name + '</u> ' + S.firstname + ((S.firstname && S.maidenname) ? (' <small><i>(' + S.maidenname + ')</i></small>') : '') + '</a>';
                                var icon = '<img width="16" src="/assets/lib/flagkit/Assets/PNG/' + S.birth_country_code + '.png" />';
                                sub += '<br><span class="fs-md">Birth ' + _x_.fdt_date_only_sm(S.birth_date) + ' at ' + S.birth_place + ' ' + icon + ' ' + S.birth_country_code + '</span>';
                }
        else{
        sub = '<a href="#!" class="fw-bold '+_x_.fdt_txtcol_person(S)+'" >' + iconP + ' ' + S.name +  ((S.firstname && S.maidenname) ? (' <small><i>(' + S.maidenname + ')</i></small>') : '') + '</a>';
                iconP = '<i class="fa-regular fa-building fa-lg"></i>';
                            sub += '<br><span class="fs-md">Ref. ' + S.legal_code + '</span>';
                }


        $('#xquote-sub').html(sub);

        $('#' + µ.holder_sub_select).hide(); //$('.step_select').hide();


        // get product params
        _x_.fajax_get('/msajax/business/app/subscriber_info', {subscriber_id:S.id, is_group:µ.is_group},
                                        function (resp) { // success
                                                console.log(resp);
                                                µ.beneficiaries = µ.fclone(resp.payload);
                                                µ._frender_policy_beneficiaries(µ.beneficiaries );


                                            µ._f_quote_form();
                                                }
                                        );
}


    µ.fclone = function(o){ return JSON.parse(JSON.stringify(o)); }

    µ._frender_policy_beneficiaries = function (sub_data) {
        //.................................................

        $('.wall-policy').show();

        var html = '';

        if (!µ.is_group)
            for (var i = 0; i < sub_data.Family.length; i++) {
                var B = sub_data.Family[i];

                var lb = '<i class="fa-solid fa-person-half-dress"></i> ' + B.name;
                var id = B.id;

                html += '\
                ' + µ._f_checked(id, lb) + '\
            ';

            }



        $('#xquote-benef').html(html)
    }


    µ._f_select_product = function (el) {
        //........................................

        var row_data = _x_.fdt_row_data(µ.DT_Product, el);

        µ.product = row_data;


        // compose prd
        var P = µ.product, prd = '';
        prd += '<span class="dt_lk_open"><i class="fa-solid fa-hand-holding-droplet"></i> ' + P.name + ' </span>';
        prd += ('<br><span class="badge text-bg-secondary"><i class="fa-solid fa-tag"></i> ' + P.family_name + '</span>');
        if (parseInt(P.is_auto_insurance)) prd += '&nbsp; <span class="badge text-bg-primary">Auto-insurance</span>';

        if (parseInt(P.is_auto_insurance) || P.main_company_id || P.geozone_id) prd += '<br>';
        if (parseInt(P.has_base_insurance)) prd += '&nbsp;<span class="badge text-bg-warning">' + P.base_insurance_name + '</span>';
        if (P.main_company_id) prd += ('&nbsp;<i class="fa-solid fa-building-shield"></i> ' + P.main_company_name);
        if (P.geozone_id) prd += ('&nbsp;<i class="fa-solid fa-earth-africa"></i> ' + P.geozone_name);



        $('#xquote-prd').html(prd);

        $('#' + µ.holder_prd_select).hide(); //$('.step_select').hide();


        // get product params
        _x_.fajax_get('/msajax/business/app/price_options', { product_id: P.id, is_group:µ.is_group },
            function (resp) { // success
                console.log(resp);
                µ.product_info = µ.fclone(resp.payload);
                µ._frender_product_options(µ.product_info);

                µ._f_quote_form();
            }
        );

    }




    /**
     * Price Policy to get quote
     * data :
     *          Subscriber id
     *          Product Id
     *          List beneficiaries [ Principal / Spouse / Childs ]
     *
		'is_group'              => 'required|integer',
        'product_id'            => 'required|integer',
		'subscriber_id'         => 'required|integer',

        // list ids discount
        'list_discount'              => 'nullable|string',

        // list id ids process_fees
        'list_process_fees'          => 'nullable|string',

        // dynamic price data
        'price_inputs'              => 'nullable|string',
     */

    µ._f_quote_form = function() {
    //...................................

        if (µ.subscriber && µ.product) { }
        else return;


        $('#xquote-save').show();

    }

    µ._f_quote = function() {
    //...................................

        if (µ.subscriber && µ.product) { }
        else return;


        $('#xquote-save').show();

        var price_data = {
            is_group: µ.is_group,
            subscriber_id: µ.subscriber.id,
            product_id: µ.product.id,
            price_data: 5,
            //-----------------------------
            list_discount: '',
            list_process_fees: '',
            price_inputs : ''
        };

        // get beneficiaries data
        price_data.beneficiaries    = JSON.stringify( µ._f_get_beneficiaries() );

        // get price inputs data
        price_data.price_inputs = JSON.stringify(µ._f_get_price_inputs());
        price_data.list_process_fees = µ._f_get_price_options_process_fees().join(',')
        price_data.list_discount = µ._f_get_price_options_discount().join(',');

        // get product params
        _x_.fajax_put('/msajax/business/app/quotation', price_data,
            function (resp) { // success
                console.log(resp);

                µ._f_view_price(resp.payload);

            }
        );
    }

µ._f_get_beneficiaries = function(){
//....................................

    var beneficiaries = [];

    if (!µ.is_group) {

        var P = µ.beneficiaries.Person;
        beneficiaries.push({ person_id: P.id, type: 0, birth_date: P.birth_date });
        for (var i = 0; i < µ.beneficiaries.Family.length; i++) {
            var B = µ.beneficiaries.Family[i];

            var relation_type = B.link_type;
            beneficiaries.push({ person_id: B.id, type: relation_type, birth_date: B.birth_date });
            }
        }
    return beneficiaries;
}


    µ._f_get_price_inputs = function () {
    //.................................................

        var inputs = µ.product_info.inputs;
        var price_input = {};


        // [1] ----- model inputs
        //................................

        for(var i=0;i<inputs.length; i++){
            var input = inputs[i], input_key = '', input_def = '', input_desc = '';;

            // if (input.global) {     input_def = input.global; input_key = '';}

            if (input.principal) {  input_def = input.principal; input_key = 'principal';}
            if (input.spouse) {     input_def = input.spouse; input_key = 'spouse';}
            if (input.childs) {      input_def = input.childs; input_key = 'childs';}

            if (input.employees) {  input_def = input.employees; input_key = 'employees'; }
            if (input.insured) {    input_def = input.insured; input_key = 'insured'; }

            price_input[input_key] = {};

            switch (input_def){
                case 'age':   price_input[input_key].age = $('#xq-' + input_key + '-age').val();   break;


                case 'nb':    price_input[input_key].nb = $('#xq-' + input_key + '-nb').val();    break;


                case 'tab_age_nb': price_input[input_key].tab_age_nb = [];
                    if (input.age_list)
                    for(var a=0; a<input.age_list.length; a++){ var age = input.age_list[a];
                            var age_nb = $('#xq-' + input_key + '-age-' + age).val();
                            price_input[input_key].tab_age_nb.push({ age : age, nb : age_nb  });
                            }
                break;
                }

            }// loop inputs price




        return price_input;

    }//_f_get_price_inputs


    // ----- price options process_fees
    µ._f_get_price_options_process_fees = function ( ) {
        //.................................................

        var prd_data = µ.product_info.process_fees;
        var price_option = [];


        // [2] ----- price options
        //................................

        // process-fees
        html = '';
        for (var i = 0; i < prd_data.length; i++) { var T = prd_data[i];
            var id = document.getElementById('xqProcessFees' + T.id);
            if(id.checked ) price_option.push( T.id );
            }

    return price_option;
    }




    // ----- price options discount
    µ._f_get_price_options_discount = function ( ) {
        //.................................................

        var prd_data = µ.product_info.discounts;
        var price_option = [];

        // process-fees
        html = '';
        for (var i = 0; i < prd_data.length; i++) { var T = prd_data[i];
            var id = document.getElementById('xqDiscount' + T.id);
            if (id.checked) price_option.push(T.id);
            }

        return price_option;
    }





    µ._frender_price_inputs = function () {
    //.................................................
        var html = ''; //'<h5>Price inputs</h5>';
        var inputs = µ.product_info.inputs;

        for(var i=0;i<inputs.length; i++){
            var input = inputs[i], input_key = '', input_def = '', input_desc = '';;

            // if (input.global) {     input_def = input.global; input_key = '';}

            if (input.principal) {  input_def = input.principal; input_key = 'principal';}
            if (input.spouse) {     input_def = input.spouse; input_key = 'spouse';}
            if (input.childs) {      input_def = input.childs; input_key = 'childs';}

            if (input.employees) {  input_def = input.employees; input_key = 'employees'; }
            if (input.insured) {    input_def = input.insured; input_key = 'insured'; }


            switch (input_def){
                case 'age':
                            html += '\
<div class="row p-1 m-1 bg-warning-subtle">\
  <label for="xq-' + input_key + '-age" class="col form-label fw-semibold"><i class="fa-regular fa-keyboard"></i> Age ' + input_key +'</label>\
  <input type="text" placeholder="35 ..." class="col form-control form-control-sm" id="xq-' + input_key + '-age">\
</div>\
';
                            break;


                case 'nb':
                            html += '\
<div class="row p-1 m-1 bg-warning-subtle">\
  <label for="xq-' + input_key + '-nb" class="col form-label fw-semibold"><i class="fa-regular fa-keyboard"></i> Number  ' + input_key +'</label>\
  <input type="text" placeholder="5 ..." class="col form-control form-control-sm" id="xq-' + input_key + '-nb">\
</div>\
';

                break;


                case 'tab_age_nb':
                    if (input.age_list)
                    for(var a=0; a<input.age_list.length; a++){ var age = input.age_list[a];
                            html += '\
<div class="row p-1 m-1 bg-warning-subtle">\
  <label for="xq-' + input_key + '-age-' + age + '" class="col form-label fw-semibold"><i class="fa-regular fa-keyboard"></i> Age ' + input_key +' from '+age+' (nb)</label>\
  <input type="text" placeholder="7 ..." class="col form-control form-control-sm" id="xq-' + input_key + '-age-' + age +'">\
</div>\
';
                }
                break;
                }
        }


        html = '<form>' + html + '</form>';

    $('#xquote-inputs').html(html);

    }

    µ._frender_product_options = function (prd_data) {
    //.................................................

        $('#' + µ.holder_details + '').show();
        µ.view_details = true;



        µ._frender_price_inputs();


        var html = '';


        // taxes
        html = '';
        for (var i = 0; i < prd_data.taxes.length; i++) {
            var T = prd_data.taxes[i];

            var lb = '<i class="fa-solid fa-money-check-dollar"></i> ' + T.name + ' ( ' + (T.value_rate ? (T.value_rate + "%") : '') + ' ' + (T.value_fix ? ('Fix ' + T.value_fix) : '') + ' )';
            var id = 'xqTax' + T.id;

            html += '\
                ' + µ._f_checked(id, lb, 1) + '\
            ';
        }


        $('#xquote-tax').html(html)




        // process-fees
        html = '';
        for (var i = 0; i < prd_data.process_fees.length; i++) {
            var T = prd_data.process_fees[i];

            var lb = '<i class="fa-solid fa-comment-dollar"></i> ' + T.name + ' ( ' + (T.value_rate ? (T.value_rate + "%") : '') + ' ' + (T.value_fix ? ('Fix ' + T.value_fix) : '') + ' )';
            var id = 'xqProcessFees' + T.id;

            html += '\
                ' + µ._f_checkbox(id, lb, 1) + '\
            ';
        }


        $('#xquote-process-fees').html(html)




        // process-fees
        html = '';
        for (var i = 0; i < prd_data.discounts.length; i++) {
            var T = prd_data.discounts[i];

            var lb = '<i class="fa-solid fa-tags"></i> ' + T.name + ' ( ' + (T.value_rate ? (T.value_rate + "%") : '') + ' ' + (T.value_fix ? ('Fix ' + T.value_fix) : '') + ' )';
            var id = 'xqDiscount' + T.id;

            html += '\
                ' + µ._f_checkbox(id, lb, 0) + '\
            ';
        }


        $('#xquote-discount').html(html);
    }



    µ._f_checked = function (id, lb, disable) {
        //-------------------------------------

        return '<div class="mb-1 ps-2 border-bottom border-2 border-dark-subtle bg-light">\
<div class="form-check form-switch ">\
    <i class="fa-solid fa-circle-check"></i>\
    <label class="form-label form-check-label" for="' + id + '" style="margin-bottom:0px!important;">\
        ' + lb + '\
    </label>\
</div></div>\
';
    }

    µ._f_checkbox = function (id, lb, checked) {
        //-------------------------------------

        return '<div class="mb-1 ps-2 border-bottom border-2 border-dark-subtle bg-light">\
<div class="form-check form-switch ">\
    <input class="form-check-input" type="checkbox" role="switch" name="' + id + '" id="' + id + '" ___onchange="µ._f_checkbox_toggle(this);" ' + (checked ? 'checked' : '') + '>\
    <label class="form-label form-check-label" for="' + id + '" style="margin-bottom:0px!important;">\
        ' + lb + '\
    </label>\
</div></div>\
';

    }


    µ.f_back = function(){
    //...........................

        $('#' + µ.holder_prd_select).hide();
        $('#' + µ.holder_sub_select).hide();

        if(µ.view_details){
            $('#' + µ.holder_details).show();
            }


    }


};// ¤¤¤¤¤¤¤¤¤¤¤¤¤ Enf of Class ¤¤¤¤¤¤¤¤¤¤¤¤


/***************************************
 * .....................................
 * Public Interface
 * .....................................
 ***************************************
 */
XQuote.prototype = {
    f_init:                 function (p) {      this._f_init(p);    },
    f_render_init:          function (h) {      this._f_render_init(h);    },

    f_quote_start:          function (is_group) { this._f_quote_start(is_group); },


    f_Subscriber :          function () {  this ._f_Subscriber(); },
    f_Product :             function () {  this ._f_Product(); },

    f_select_subscriber: function (el) { this._f_select_subscriber(el); },
    f_select_product: function (el) { this._f_select_product(el); },

    f_quote: function (el) { this._f_quote(); },

    f____END____ : function(){}
    }

