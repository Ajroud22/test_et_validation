
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
function XPricer(var_name, price_model) {
    //::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
    //::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

    var µ = this;

    µ.TAB_INDIV = 1;
    µ.TAB_GROUP = 2;

    µ.PRICE_AGE_MIN = 1;
    µ.PRICE_AGE_MAX = 99;
    µ.PRICE_CHILD_MAX = 20;

    µ.INDIV_MAX_NB = 20;
    µ.GROUP_MAX_NB = 100000;

    µ.var          = var_name;

    µ.price_model = price_model ? price_model : null;

    µ.price_model_edit  = null;


    µ.tab = µ.TAB_INDIV;

    µ.mode_indiv = 'age_insured_type';
    µ.mode_group = 'age_insured_nb';

    if (µ.price_model) {
        µ.price_model_edit = JSON.parse(JSON.stringify(µ.price_model));
        µ.mode_indiv = µ.price_model.indiv.price_model;
        µ.mode_group = µ.price_model.group.price_model;
    }

    µ._hoder_edit = null;
    µ._hoder_view = null;

    µ.is_view = 1;
    µ.is_edit = 1;
    µ.DISABLE = '';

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

    µ.log = function (s) { console.log('[XPricer] ' + s); }
    µ._f_labels = function (l) {
    //...............................
        µ.LB = l;
        }


    µ._f_init = function (price_model) {
    //...................................................
        µ.price_model       = price_model;
        }

    µ.v = function () { return µ.var; }

    µ._f_reset_price_edit = function() {
    //................................
        µ.price_model_edit = JSON.parse(JSON.stringify( µ.price_model ));

        µ.mode_indiv = µ.price_model.indiv.price_model;
        µ.mode_group = µ.price_model.group.price_model;

        µ._f_render_edit(µ._holder_edit );
        }

    µ._f_get_json = function () {
        //................................
        return JSON.stringify(µ.price_model_edit);
    }



    µ._f_get_mode_indiv_lb = function (mode) {
    //.................................
        var lb = mode;
        switch( mode ){
            case 'age_insured_type': lb = µ.LB.IND_PRICE_AGE_INSURED_TYPE; break;
            case 'age_insured_nb': lb = µ.LB.IND_PRICE_AGE_INSURED_NB; break;
            case 'unique': lb = µ.LB.IND_PRICE_UNIQUE; break;
            }

        return lb;
    }

    µ._f_get_mode_group_lb = function (mode) {
    //.................................
        var lb = mode;
        switch( mode ){
            case 'age_employee_nb': lb = µ.LB.GRP_PRICE_AGE_EMPLOYEES_NB; break;
            case 'age_insured_nb': lb = µ.LB.GRP_PRICE_AGE_INSURED_NB; break;
            case 'unique': lb = µ.LB.GRP_PRICE_UNIQUE; break;
            }

        return lb;
    }
    µ._f_mode_indiv = function(mode){
    //.................................
        µ.mode_indiv = mode.value; µ.log(µ.mode_indiv);
        µ.price_model_edit.indiv.price_model = µ.mode_indiv;
        $('.mode_indiv').hide();
        $('#xindiv_' + µ.mode_indiv + '_' + µ.var ).show();
        }

    µ._f_mode_group = function (mode) {
    //.................................
        µ.mode_group = mode.value; µ.log(µ.mode_group);
        µ.price_model_edit.group.price_model = µ.mode_group;
        $('.mode_group').hide();
        $('#xgroup_' + µ.mode_group + '_' + µ.var ).show();
        }

    µ._f_render_edit = function(holder) {
    //...................................................
        return µ._f_render_model(holder, 0);
        }


    µ._f_render_view = function(holder) {
    //...................................................
        return µ._f_render_model (holder, 1);
        }


    µ._f_render_model = function(holder, is_view) {
    //...................................................

        if (is_view) {  µ._holder_view = holder;    µ.is_view = 1;      µ.is_edit = 0; }
        else {          µ._holder_edit = holder;    µ.is_view = 0;      µ.is_edit = 1; }

        µ.DISABLE = (is_view ? 'disabled' : '');
        var VID = ''; if(is_view) VID = 'v_';

            var html = '';

            html += '<div class="row mb-3"><div class="col">\
            <ul class="nav nav-tabs justify-content-center p-0 bordered-tab border border-top-0 border-start-0 border-end-0 d-inline-flex" id="'+VID+'priceTab-' + µ.var + '" role="tablist">\
                <li class="nav-item"> \
                    <a class=" fs-6 nav-link px-10 py-3 fw-bold border-top-0 border-start-0 border-end-0 ' + (µ.tab == µ.TAB_INDIV ? 'active' : '') + '" data-bs-toggle="tab" href="#' + VID +'tab_PriceIndiv_' + µ.var + '" aria-controls="tab_PriceIndiv_' + µ.var + '" aria-selected="false" role="tab" tabindex="-1">\
                        ' + µ.LB.PRICE_INDIV + '\
                    </a> \
                </li>\
                <li class="nav-item"> \
                    <a class=" fs-6 nav-link px-10 py-3 fw-bold border-top-0 border-start-0 border-end-0 ' + (µ.tab == µ.TAB_GROUP ? 'active' : '') + '" data-bs-toggle="tab" href="#' + VID +'tab_PriceGroup_' + µ.var + '" aria-controls="tab_PriceGroup_' + µ.var + '" aria-selected="false" role="tab" tabindex="-1">\
                        ' + µ.LB.PRICE_GROUP + '\
                    </a> \
                </li> \
            </ul>\
            </div><div class="col text-end pt-3 ' + ( is_view ? 'd-none' : '' ) + '"  id="resetPrice-' + µ.var + '"><a href="#!" onclick="'+ µ.var +'.f_reset_price_edit();" class="btn btn-md btn-outline-warning text-end"><i class="fa-solid fa-eraser"></i> Reset</a></div></div>\
            <div class="tab-content"> \
                <div class="m-3 tab-pane ' + (µ.tab == µ.TAB_INDIV ? 'active' : '') + '" id="' + VID +'tab_PriceIndiv_' + µ.var + '"> \
                    <div class="btn-group btn-group-sm d-flex w-100" role="group" aria-label="Basic radio toggle button group">\
                                \
                            <input onchange="' + µ.var + '.f_mode_indiv(this);" value="age_insured_type" type="radio" class="btn-check" name="price_indiv_' + µ.var + '" id="' + VID +'indiv_age_insured_type_' + µ.var + '" autocomplete="off" ' + ((µ.mode_indiv == 'age_insured_type') ? 'checked' : '') + ' ' + (µ.DISABLE)+'>\
                            <label class="btn btn-outline-primary" for="' + VID +'indiv_age_insured_type_' + µ.var + '">' + µ.LB.IND_PRICE_AGE_INSURED_TYPE + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_indiv(this);" value="age_insured_nb" type="radio" class="btn-check" name="price_indiv_' + µ.var + '" id="' + VID +'indiv_age_insured_nb_' + µ.var + '" autocomplete="off" ' + ((µ.mode_indiv == 'age_insured_nb') ? 'checked' : '') + ' ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'indiv_age_insured_nb_' + µ.var + '">' + µ.LB.IND_PRICE_AGE_INSURED_NB + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_indiv(this);" value="insured_nb" type="radio" class="btn-check" name="price_indiv_' + µ.var + '" id="' + VID +'indiv_insured_nb_' + µ.var + '" autocomplete="off" ' + ((µ.mode_indiv == 'insured_nb') ? 'checked' : '') + ' ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'indiv_insured_nb_' + µ.var + '">' + µ.LB.IND_PRICE_INSURED_NB + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_indiv(this);" value="unique" type="radio" class="btn-check" name="price_indiv_' + µ.var + '" id="' + VID +'indiv_unique_' + µ.var + '" autocomplete="off" ' + ((µ.mode_indiv == 'unique') ? 'checked' : '') + ' ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'indiv_unique_' + µ.var + '">' + µ.LB.IND_PRICE_UNIQUE + '</label>\
                    </div>\
                    <div class="mt-2 ' + VID +'mode_indiv" style=" ' + ((µ.mode_indiv != 'age_insured_type') ? 'display:none;' : '') + '" id="'+ VID +'xindiv_age_insured_type_' + µ.var + '">' + µ._f_price_indiv_age_insured_type()+'</div>\
                    <div class="mt-2 ' + VID + 'mode_indiv" style=" ' + ((µ.mode_indiv != 'age_insured_nb') ? 'display:none;' : '') + '" id="' + VID + 'xindiv_age_insured_nb_' + µ.var + '">' + µ._f_price_indiv_age_insured_nb() + '</div>\
                    <div class="mt-2 ' + VID + 'mode_indiv" style=" ' + ((µ.mode_indiv != 'insured_nb') ? 'display:none;' : '') + '" id="' + VID + 'xindiv_insured_nb_' + µ.var + '">' + µ._f_price_indiv_insured_nb()+'</div>\
                    <div class="mt-2 ' + VID + 'mode_indiv" style=" ' + ((µ.mode_indiv != 'unique') ? 'display:none;' : '') + '" id="'+ VID +'xindiv_unique_' + µ.var + '">' + µ._f_price_indiv_unique()+'</div>\
                </div> \
                <div class="m-3 tab-pane ' + (µ.tab == µ.TAB_GROUP ? 'active' : '') + '" id="' + VID +'tab_PriceGroup_' + µ.var + '">\
                    \
                    <div class="btn-group btn-group-sm d-flex w-100" role="group" aria-label="Basic radio toggle button group">\
                                \
                            <input onchange="' + µ.var + '.f_mode_group(this);" value="age_employee_nb" type="radio" class="btn-check" name="price_group_' + µ.var + '" id="' + VID +'group_age_employee_nb_' + µ.var + '" autocomplete="off"  ' + ((µ.mode_group == 'age_employee_nb') ? 'checked' : '') + '  ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'group_age_employee_nb_' + µ.var + '">' + µ.LB.GRP_PRICE_AGE_EMPLOYEES_NB + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_group(this);" value="age_insured_nb" type="radio" class="btn-check" name="price_group_' + µ.var + '"  id="' + VID +'group_age_insured_nb_' + µ.var + '" autocomplete="off" ' + ((µ.mode_group == 'age_insured_nb') ? 'checked' : '') + ' ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'group_age_insured_nb_' + µ.var + '">' + µ.LB.GRP_PRICE_AGE_INSURED_NB + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_group(this);" value="employee_nb" type="radio" class="btn-check" name="price_group_' + µ.var + '" id="' + VID +'group_employee_nb_' + µ.var + '" autocomplete="off"  ' + ((µ.mode_group == 'employee_nb') ? 'checked' : '') + '  ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'group_employee_nb_' + µ.var + '">' + µ.LB.GRP_PRICE_EMPLOYEES_NB + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_group(this);" value="insured_nb" type="radio" class="btn-check" name="price_group_' + µ.var + '"  id="' + VID +'group_insured_nb_' + µ.var + '" autocomplete="off" ' + ((µ.mode_group == 'insured_nb') ? 'checked' : '') + ' ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'group_insured_nb_' + µ.var + '">' + µ.LB.GRP_PRICE_INSURED_NB + '</label>\
                                \
                            <input onchange="' + µ.var + '.f_mode_group(this);" value="unique" type="radio" class="btn-check" name="price_group_' + µ.var + '"  id="' + VID +'group_unique_' + µ.var + '" autocomplete="off" ' + ((µ.mode_group == 'unique') ? 'checked' : '') + ' ' + (µ.DISABLE) +'>\
                            <label class="btn btn-outline-primary" for="' + VID +'group_unique_' + µ.var + '">' + µ.LB.GRP_PRICE_UNIQUE + '</label>\
                    </div>\
                    <div class="mt-2 ' + VID + 'mode_group" style=" ' + ((µ.mode_group != 'age_employee_nb') ? 'display:none;' : '') + '" id="' + VID + 'xgroup_age_employee_nb_' + µ.var + '">' + µ._f_price_group_age_employee_nb() + '</div>\
                    <div class="mt-2 ' + VID + 'mode_group" style=" ' + ((µ.mode_group != 'age_insured_nb') ? 'display:none;' : '') + '" id="' + VID + 'xgroup_age_insured_nb_' + µ.var + '">' + µ._f_price_group_age_insured_nb() +'</div>\
                    <div class="mt-2 ' + VID + 'mode_group" style=" ' + ((µ.mode_group != 'employee_nb') ? 'display:none;' : '') + '" id="' + VID + 'xgroup_employee_nb_' + µ.var + '">' + µ._f_price_group_employee_nb() + '</div>\
                    <div class="mt-2 ' + VID + 'mode_group" style=" ' + ((µ.mode_group != 'insured_nb') ? 'display:none;' : '') + '" id="' + VID + 'xgroup_insured_nb_' + µ.var + '">' + µ._f_price_group_insured_nb() +'</div>\
                    <div class="mt-2 ' + VID + 'mode_group" style=" ' + ((µ.mode_group != 'unique') ? 'display:none;' : '') + '" id="'+ VID +'xgroup_unique_' + µ.var + '">' + µ._f_price_group_unique() +'</div>\
                </div> \
            </div> \
            <script type="text/javascript">\
            ';

            if(!is_view)
            html += '\
            $(\'a[data-bs-toggle="tab"]\').on(\'shown.bs.tab\', function (e) {\
                                          var newtab = e.target.hash.replace(\'#\', \'\'); /* newly activated tab*/\
                                          var oldtab = e.relatedTarget; /* previous active tab*/\
                                          '+ µ.var + '.tab = ' + µ.TAB_INDIV + ';\
                                          if(newtab == "'+ VID +'tab_PriceGroup_' + µ.var + '") '+ µ.var + '.tab = ' + µ.TAB_GROUP + ';\
                                          _x_.log("<<<Price-TAB>>> " + newtab+ " ["+'+ µ.var + '.tab'+'+"]");\
                });\
                ';

        html += '\
            </script>\
            ';

        $('#'+holder).html( html );

    }





    µ._f_price_indiv_age_insured_type = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;

        html += µ._fxpricer_tab_age_one(xpr.indiv.age_insured_type.P, µ.LB.principal, 'indiv.age_insured_type.P')
        html += µ._fxpricer_tab_age_one(xpr.indiv.age_insured_type.S, µ.LB.spouse, 'indiv.age_insured_type.S')

        html += µ._fxpricer_tab_age_nb(xpr.indiv.age_insured_type.C, µ.LB.child, 'indiv.age_insured_type.C', µ.PRICE_CHILD_MAX)

        return html;
    }

    µ._f_price_indiv_age_insured_nb = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;
        html = µ._fxpricer_tab_age_nb(xpr.indiv.age_insured_nb, µ.LB.insured, 'indiv.age_insured_nb', µ.INDIV_MAX_NB)

        return html;
    }

    µ._f_price_indiv_insured_nb = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;
        html = µ._fxpricer_tab_nb(xpr.indiv.insured_nb, µ.LB.insured, 'indiv.insured_nb', µ.INDIV_MAX_NB)

        return html;
    }

    µ._f_price_indiv_unique = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;

        html = µ._fxpricer_unique(xpr.indiv.unique, µ.LB.unique, 'indiv.unique')

        return html;
    }



    µ._f_price_group_age_employee_nb = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;

        html = µ._fxpricer_tab_age_nb(xpr.group.age_employee_nb, µ.LB.employee, 'group.age_employee_nb', µ.GROUP_MAX_NB);
        return html;
    }

    µ._f_price_group_age_insured_nb = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;
        html = µ._fxpricer_tab_age_nb(xpr.group.age_insured_nb, µ.LB.insured, 'group.age_insured_nb', µ.GROUP_MAX_NB)

        return html;
    }

    µ._f_price_group_employee_nb = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;

        html = µ._fxpricer_tab_nb(xpr.group.employee_nb, µ.LB.employee, 'group.employee_nb', µ.GROUP_MAX_NB)
        return html;
    }

    µ._f_price_group_insured_nb = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;
        html = µ._fxpricer_tab_nb(xpr.group.insured_nb, µ.LB.insured, 'group.insured_nb', µ.GROUP_MAX_NB);


        return html;
    }

    µ._f_price_group_unique = function(){
    //..................................................
        var html = '';
        var xpr = µ.price_model_edit;

        html = µ._fxpricer_unique(xpr.group.unique, µ.LB.unique, 'group.unique')

        return html;
    }






    µ._fxpricer_unique = function(price_def, title, ns) {
    //...................................................

        var price = price_def.price;

        var html = '<div class="row">\
                        <div class="col">' + title + '</div>\
                        <div class="col">\
                            <input onblur="'+ µ.var + '.fprice_set_value(\'' + ns + '\',  -1,  -1, this);" type="text" class="form-control" placeholder="1245.35" aria-label="xxxx"  id="product_price-'+ ns + '" placeholder="780" value="' + price + '" ' + (µ.DISABLE) +'>\
                        </div>\
                    </div>\
                    ';
        return html;
        }


    µ._fxpricer_tab_age_one = function(price_def, title, ns) {
    //...................................................

                var html = ''
                    + '<table width="100%" class="table table-hover"><thead class="table-light">'
                    + '<tr><th width="30%"><i class="fa-solid fa-calendar-days"></i> ' + title + ' Age</th><th width="70%"><i class="fa-solid fa-house-chimney-user"></i> Price</th></tr></thead><tbody>'

                    ;

                var no_delete = '';
                for (var i = 0; i < price_def.length; i++) {
                    // age range
                    var range = price_def[i];

                    if (i == 0 && price_def.length==2) no_delete = 'disabled';
                    if (i == 1 && price_def.length==2) no_delete = 'disabled';


                    html += '<tr id="rg-' + i + '">';

                    // zge range
                    html += '   <td class="p-3 mr-2">\
                                                <div class="input-group mb-1">\
                                                ';
                    if( µ.is_edit )html += '   \
                                                    <button class="btn btn-sm btn-primary" type="button" onclick="'+ µ.var + '.fprice_tab_add_range(\'' + ns + '\', ' + range.age + ', 0 )" ' + (i == (price_def.length - 1) ? 'disabled' : '') +'><i class="fa-regular fa-plus"></i></button> \
                                                    <button class="btn btn-sm btn-danger " type="button" onclick="' + µ.var + '.fprice_tab_delete_range(\'' + ns + '\',  ' + i + ' )" ' + no_delete +' ><i class="fa-regular fa-trash-can"></i></button> \
                                ';
                    html += '   \
                                                    <select class="form-select form-select-sm" aria-label="Select age" onchange="'+ µ.var +'.fprice_tab_update_range(\''+ns+'\', '+ i + ',this);" ' + (µ.DISABLE) +'>\
                                                        ' + µ.fprice_tab_age_list(price_def,range) + '\
                                                    </select>\
                                                </div>\
                                </td>\
                                \
                                <td class="p-3">\
                                                        <div class="row">\
                                                        ';


                    if(range.end) html += 'End of cover';
                    else html += '   \
                                                <div class="input-group  input-group-sm mb-1">\
                                                    <input onblur="'+ µ.var + '.fprice_set_value(\'' + ns + '\',  ' + i + ',  -1, this);" type="text" class="form-control" placeholder="1245.35" aria-label="xxxx"  id="product_price-'+ ns + '' + i + '" placeholder="780" value="' + range.price + '" ' + (µ.DISABLE) +'>\
                                                </div>\
                                            ';


                    html += '   \
                                                        </div>\
                                </td>\
                            </tr>\
                ';

                }

                html += '</tbody></table>';


                return (html);
            }


    µ._fxpricer_tab_nb = function(price_def, title, ns, max_nb) {
    //...................................................


                var html = ''
                    + '<table width="100%" class="table table-hover table-sm"><thead class="table-light">'
                    + '<tr><th width="50%"> ' + title + ' Number</th><th width="50%"><i class="fa-solid fa-house-chimney-user"></i>  Price per number</th></tr></thead><tbody>'

                    ;


        var xxx = 0, no_delete = '', nbs = Object.keys(price_def);
        for (var nbc in price_def) { var xprice = price_def[nbc];
            xxx++; no_delete = ''; if (xxx==1 && xxx == nbs.length) no_delete = 'disabled';

                            html += '\
                                                        <tr>\
                                                        ';



                            html += '\
                                                            <td>\
                                                                <select class="form-select form-select-sm" aria-label="Select number" onchange="'+ µ.var +'.fprice_tab_update_nb(\''+ ns + '\',' + nbc + ',this);" ' + (µ.DISABLE) +'>\
                                                                ' + µ.fprice_tab_nb_list(price_def, -1, nbc, max_nb) + '\
                                                                </select>\
                                                            </td>\
                                                                ';


                            html += '\
                                                            <td>\
                                                                <div class="input-group input-group-sm mb-1">\
                                                                    <input onblur="'+ µ.var + '.fprice_set_value(\'' + ns + '\',  -1,  ' + nbc + ', this);" type="text" class="form-control" placeholder="1245.35" aria-label="xxxx"  id="product_price-'+ ns + 'x-' + nbc + '" placeholder="780" value="' + xprice + '" ' + (µ.DISABLE) +'>\
                                                                \
                                                                ';


                            if( µ.is_edit ){
                                html += '\
                                            <button class="btn btn-sm btn-outline-danger" type="button" onclick="'+ µ.var + '.fprice_tab_delete_nb(\'' + ns + '\', -1,' + nbc + ')"  ' + no_delete +'><i class="fa-solid fa-xmark"></i></button>\
                                            <button class="btn btn-sm btn-outline-primary" ' + (nbc >= max_nb ? 'disabled' : '') + ' type="button" onclick="' + µ.var + '.fprice_tab_add_nb(\'' + ns + '\', -1,' + nbc + ',' + max_nb + ')"><i class="fa-solid fa-plus"></i></button>\
                                    ';
                            }


                            html += '\
                                                                </div>\
                                                            </td>\
                                                            ';


                            html += '\
                                                        </tr>\
                                                        ';
                        }


                html += '</tbody></table>';


                return (html);
            }



    µ._fxpricer_tab_age_nb = function(price_def, title, ns, max_nb) {
    //...................................................................


                var html = ''
                    + '<table width="100%" class="table table-hover table-sm"><thead class="table-light">'
                    + '<tr><th width="30%"><i class="fa-solid fa-calendar-days"></i> ' + title + ' Age</th><th width="70%"><i class="fa-solid fa-house-chimney-user"></i>  Price per number</th></tr></thead><tbody>'

                    ;

                var no_delete = '';
                for (var i = 0; i < price_def.length; i++) {

                    // age range
                    var range = price_def[i];


                    if (i == 0 && price_def.length == 2) no_delete = 'disabled';
                    if (i == 1 && price_def.length == 2) no_delete = 'disabled';

                    html += '<tr id="rg-' + i + '">';

                    // zge range
                    html += '   <td class="p-3 mr-2">\
                                                <div class="input-group mb-1">\
                                                ';
                    if( µ.is_edit )html += '   \
                                                    <button class="btn btn-sm btn-primary" type="button" onclick="'+ µ.var + '.fprice_tab_add_range(\'' + ns + '\',  ' + range.age + ', 1 )" ' + (i==(price_def.length-1) ? 'disabled' : '') +'><i class="fa-regular fa-plus"></i></button> \
                                                    <button class="btn btn-sm btn-danger"  type="button" onclick="' + µ.var + '.fprice_tab_delete_range(\'' + ns + '\',  ' + i + ' )"  ' + no_delete +'><i class="fa-regular fa-trash-can"></i></button> \
                                                    ';
                    html += '   \
                                                    <select class="form-select form-select-sm" aria-label="Select age" onchange="'+µ.var+'.fprice_tab_update_range(\''+ ns +'\', '+ i + ',this);" ' + (µ.DISABLE) +'>\
                                                        ' + µ.fprice_tab_age_list(price_def,range) + '\
                                                    </select>\
                                                </div>\
                                </td>';

                    // child
                    html += '   <td class="p-3">';

                        if( range.end ) html += 'End of cover';

                        else {
                            var xxx = 0, no_delete='',  nbs = Object.keys(range.price_tab);
                            for (var nbc in range.price_tab) {

                                xxx++; no_delete = ''; if (xxx == 1 && xxx == nbs.length) no_delete = 'disabled';

                            html += '\
                                                        <div class="row">\
                                                        ';



                            html += '\
                                                            <div class="input-group  input-group-sm mb-1">\
                                                                <select class="form-select form-select-sm" aria-label="Select number" onchange="'+ µ.var +'._fprice_tab_age_update_nb(\''+ ns + '\', ' + i + ',' + nbc + ',this);" ' + (µ.DISABLE) +'>\
                                                                ' + µ.fprice_tab_nb_list(range, i, nbc, max_nb) + '\
                                                                </select>\
                                                                <input onblur="'+ µ.var +'.fprice_set_value(\''+ ns +'\',  ' + i + ',  ' + nbc + ', this);" type="text" class="form-control" placeholder="1245.35" aria-label="xxxx"  id="product_price-'+ ns + '' + i + '-' + nbc + '" placeholder="780" value="' + range.price_tab[nbc] + '" ' + (µ.DISABLE) +'>\
                                                                \
                                                                ';

                            if( µ.is_edit ){
                                html += '\
                                            <button class="btn btn-sm btn-outline-danger" type="button" onclick="'+ µ.var +'.fprice_tab_delete_nb(\''+ ns +'\', ' + i + ',' + nbc + ')" ' + no_delete +'><i class="fa-solid fa-xmark" ></i></button>\
                                            <button class="btn btn-sm btn-outline-primary" ' + (nbc >= max_nb ? 'disabled' : '') + ' type="button" onclick="' + µ.var + '.fprice_tab_add_nb(\'' + ns + '\', ' + i + ',' + nbc + ',' +  max_nb + ')"><i class="fa-solid fa-plus"></i></button>\
                                    ';
                            }


                            html += '\
                                                            </div>\
                                                            ';


                            html += '\
                                                        </div>\
                                                        ';
                            }
                        }

                    html += '   </td>';



                    html += '</tr>';

                }

                html += '</tbody></table>';


                return (html);
            }


        µ.fprice_tab_age_list = function(price_def, range) {
        //....................................

            var end_range = price_def[price_def.length - 1];

            var min_age = µ.PRICE_AGE_MIN;
            var max_age = µ.PRICE_AGE_MAX;
            if (range.end) {
                min_age=0;
                if (price_def.length>1){
                    var pre_end_range = price_def[ price_def.length-2 ];
                    min_age = pre_end_range.age;
                    }
                }
            else var max_age = end_range.age;


            var age = range.age;
            let ages = price_def.map(obj => obj.age);

            var sel = '';
            for (var i = min_age/* µ.PRICE_AGE_MIN */; i <= max_age/* µ.PRICE_AGE_MAX */; i++) {
                var sel_tag = '', sel_star = '';
                if (ages.indexOf(i) !== -1 && age != i) continue;
                if (i == age) { sel_tag = 'selected'; sel_star = '*'; }
                sel += '<option value="' + i + '" ' + (sel_tag) + '>' + sel_star + 'From ' + i + ' years</option>';
                }

            return sel;
        }

        µ.fprice_tab_nb_list = function (range, rangeIdx, nb, max_nb) {
            //....................................

            //var nbs = Object.keys(range[rangeIdx].price_tab);
            var nbs = [];
            if (rangeIdx == -1) nbs = Object.keys(range);
            else                nbs = Object.keys(range.price_tab);


            var sel = '';

            var _max_nb = 10;

            if(max_nb >= 10){
                var start_max = 9; if(max_nb<=µ.INDIV_MAX_NB) start_max = µ.INDIV_MAX_NB;
                for (var i = 1; i <= start_max/* µ.PRICE_CHILD_MAX */; i++) {
                        var sel_tag = '', sel_star = '';
                        if (nbs.indexOf(i) !== -1 && nb != i) continue;
                        if (i == nb) { sel_tag = 'selected'; sel_star = '*'; }
                        sel += '<option value="' + i + '" ' + (sel_tag) + '>' + sel_star + 'From ' + i + '</option>';
                        }
            }

            if (max_nb >= 100)
            for (var _i = 1; _i < _max_nb/* µ.PRICE_CHILD_MAX */; _i++) { var i = _i*10;
                    var sel_tag = '', sel_star = '';
                    if (nbs.indexOf(i) !== -1 && nb != i) continue;
                    if (i == nb) { sel_tag = 'selected'; sel_star = '*'; }
                    sel += '<option value="' + i + '" ' + (sel_tag) + '>' + sel_star + 'From ' + i + '</option>';
                    }

            if (max_nb >= 1000)
            for (var _i = 1; _i < _max_nb/* µ.PRICE_CHILD_MAX */; _i++) { var i = _i*100;
                    var sel_tag = '', sel_star = '';
                    if (nbs.indexOf(i) !== -1 && nb != i) continue;
                    if (i == nb) { sel_tag = 'selected'; sel_star = '*'; }
                    sel += '<option value="' + i + '" ' + (sel_tag) + '>' + sel_star + 'From ' + i + '</option>';
                    }

            if (max_nb >= 10000)
            for (var _i = 1; _i < _max_nb/* µ.PRICE_CHILD_MAX */; _i++) { var i = _i*1000;
                    var sel_tag = '', sel_star = '';
                    if (nbs.indexOf(i) !== -1 && nb != i) continue;
                    if (i == nb) { sel_tag = 'selected'; sel_star = '*'; }
                    sel += '<option value="' + i + '" ' + (sel_tag) + '>' + sel_star + 'From ' + i + '</option>';
                    }

            if (max_nb >= 100000)
            for (var _i = 1; _i < _max_nb/* µ.PRICE_CHILD_MAX */; _i++) { var i = _i*10000;
                    var sel_tag = '', sel_star = '';
                    if (nbs.indexOf(i) !== -1 && nb != i) continue;
                    if (i == nb) { sel_tag = 'selected'; sel_star = '*'; }
                    sel += '<option value="' + i + '" ' + (sel_tag) + '>' + sel_star + 'From ' + i + '</option>';
                    }

            return sel;
        }



    µ._fprice_set_value = function(ns, rangIdx, nb,  el) {
        //-----------------------------------------------
            var val_price = $(el).val();

            var range = µ._fns( µ.price_model_edit, ns);

            if(rangIdx ==  -1){

                    if(nb==-1)  range = val_price;
                    else        range[nb] = val_price;


                    }
            else {
                    if(nb==-1)  range[rangIdx].price = val_price;
                    else        range[rangIdx].price_tab[nb] = val_price;
                    }

            //µ._f_render_edit(µ._holder_edit); //frender_edit_ProductPrice();

        }




        µ._fprice_tab_update_range = function(ns, rangIdx, sel) {
        //-----------------------------------------------
            var age = $(sel).val();

            var range = µ._fns( µ.price_model_edit, ns);
            range[rangIdx].age = age; //MD_data_ProductPrice_edit[rangIdx].range = age;
            range.sort((a, b) => a.age - b.age); //MD_data_ProductPrice_edit.sort((a, b) => a.range - b.range);

            µ._f_render_edit(µ._holder_edit); //frender_edit_ProductPrice();

        }


        µ._fprice_tab_age_update_nb = function(ns, rangIdx, nb, sel) {
        //-----------------------------------------------

            var _nb = $(sel).val();

            // delete old one
            var range = µ._fns(µ.price_model_edit, ns);
            var old_price =  range[rangIdx].price_tab[nb]; // MD_data_ProductPrice_edit[rangIdx][typ][nb];
            delete range[rangIdx].price_tab[nb]; //MD_data_ProductPrice_edit[rangIdx][typ][nb];

            // add new one
            range[rangIdx].price_tab[_nb] = old_price; //MD_data_ProductPrice_edit[rangIdx][typ][_nb] = old_price;

            range.sort((a, b) => a.age - b.age); //MD_data_ProductPrice_edit.sort((a, b) => a.range - b.range);
            µ._f_render_edit(µ._holder_edit); //frender_edit_ProductPrice();

        }

        µ._fprice_tab_update_nb = function(ns, nb, sel) {
        //-----------------------------------------------

            var _nb = $(sel).val();

            // delete old one
            var range = µ._fns(µ.price_model_edit, ns);
            var old_price = range[nb]; ; //range[rangIdx].price_tab[nb];
            delete range[nb];  //range[rangIdx].price_tab[nb];

            // add new one
            range[_nb] = old_price;  //range[rangIdx].price_tab[_nb] = old_price;

            µ._f_render_edit(µ._holder_edit);

        }

        µ._fprice_tab_add_range = function(ns, _start_age, is_price_tab) {
        //----------------------------------------------------------------

            var start_age = _start_age ? _start_age : µ.PRICE_AGE_MIN;

            var range = µ._fns(µ.price_model_edit, ns);

            let ages = range.map(obj => obj.age); //MD_data_ProductPrice_edit.map(obj => obj.range);
            var max_range = Math.max(...ages),
                new_age = (max_range + 1);
            if (new_age > µ.PRICE_AGE_MAX) new_age = 0;

            for (var i = (start_age + 1); i <= µ.PRICE_AGE_MAX; i++) {
                if (ages.indexOf(i) !== -1) continue;
                new_age = i;
                break;
            }

            var new_range = { "age": new_age };
            if( is_price_tab ) new_range['price_tab'] = {1 : 12.3};
            else new_range['price'] = 12.5;

            range.push( new_range ); //MD_data_ProductPrice_edit.push({ "range": new_age })

            range.sort((a, b) => a.age - b.age); //MD_data_ProductPrice_edit.sort((a, b) => a.range - b.range);
            µ._f_render_edit(µ._holder_edit); //frender_edit_ProductPrice();
        }


        µ._fprice_tab_delete_range = function(ns, rangIdx) {
            //-----------------------------------------------

            var range = µ._fns(µ.price_model_edit, ns);
            range.splice(rangIdx, 1) ;
            range.sort((a, b) => a.age - b.age);
            µ._f_render_edit(µ._holder_edit);
        }



        µ._fprice_tab_delete_nb = function(ns, rangId, nb) {
            //-----------------------------------------------

            var range = µ._fns(µ.price_model_edit, ns);
            if (rangId == -1){
                delete range[nb]; // delete MD_data_ProductPrice_edit[rangId][typ][nb];
                var nbs = Object.keys(range); //Object.keys(MD_data_ProductPrice_edit[rangId][typ]);
                if (!nbs || nbs.length < 1) {
                    delete range[nb]; // MD_data_ProductPrice_edit[rangId][typ];
                    }
                }

            else{

                delete range[rangId].price_tab[nb]; // delete MD_data_ProductPrice_edit[rangId][typ][nb];
                var nbs = Object.keys(range[rangId].price_tab); //Object.keys(MD_data_ProductPrice_edit[rangId][typ]);
                if (!nbs || nbs.length < 1) {
                    delete range[rangId].price_tab[nb]; // MD_data_ProductPrice_edit[rangId][typ];
                    }
            }

            µ._f_render_edit(µ._holder_edit); //frender_edit_ProductPrice();

        }


        µ._fprice_tab_add_nb = function(ns, rangId, nb, max_nb) {
            //-----------------------------------------------

            var range = µ._fns(µ.price_model_edit, ns);

            var max = 0, new_nb = 0;

            if (rangId == -1) {
                if (!range) range = {};
                var list_nb = Object.keys(range);
                }
            else{
                if (!range[rangId].price_tab) range[rangId].price_tab = {};
                var list_nb = Object.keys(range[rangId].price_tab);
                }

            max = Math.max(...list_nb);

            if (new_nb > max_nb /* µ.PRICE_CHILD_MAX */) new_nb = 0;

            var nb_vals = µ._f_range_nbs(max_nb);

            // for (var i = (nb + 1); i <= µ.PRICE_CHILD_MAX; i++) {
            //     if (list_nb.indexOf(i) !== -1) continue;
            //     new_nb = i;
            //     break;
            //     }

            for(var i=0; i<nb_vals.length; i++){ var nb_val = nb_vals[i];
                if(nb_val<=nb) continue;
                new_nb = nb_val;
                break;
                }

            if (rangId == -1) {
                range[new_nb] = 123.45; //MD_data_ProductPrice_edit[rangId][typ][new_nb] = 123.45;
                }
            else {
                range[rangId].price_tab[new_nb] = 123.45; //MD_data_ProductPrice_edit[rangId][typ][new_nb] = 123.45;
                }

            µ._f_render_edit(µ._holder_edit); //frender_edit_ProductPrice();
        }


        µ._f_range_nbs = function(max_nb){
        //....................................

            var _max_nb = 10, list_nb = [];

            if (max_nb >= 10) {
                var start_max = 9; if (max_nb <= µ.INDIV_MAX_NB) start_max = µ.INDIV_MAX_NB;
                for (var i = 1; i <= start_max; i++) { list_nb.push( i ); }
            }

            if (max_nb >= 100)      for (var _i = 1; _i < _max_nb; _i++) { var i = _i * 10;     list_nb.push(i); }
            if (max_nb >= 1000)     for (var _i = 1; _i < _max_nb; _i++) { var i = _i * 100;    list_nb.push(i); }
            if (max_nb >= 10000)    for (var _i = 1; _i < _max_nb; _i++) { var i = _i * 1000;   list_nb.push(i); }
            if (max_nb >= 100000)   for (var _i = 1; _i <=_max_nb; _i++) { var i = _i * 10000;  list_nb.push(i); }

            return list_nb;
        } //µ._f_range_nbs



        µ._fns = function(obj, path){
        //-----------------------------

            return path.split('.').reduce((acc, part) => acc && acc[part], obj);

            }



}; // ¤¤¤¤¤¤¤¤¤¤¤¤¤ Enf of Class ¤¤¤¤¤¤¤¤¤¤¤¤


/***************************************
 * .....................................
 * Public Interface
 * .....................................
 ***************************************
 */
XPricer.prototype = {
    f_init:     function (p) {      this._f_init(p);    },

    f_get_json: function () { return this._f_get_json();    },
    f_labels:   function (p) {      this._f_labels(p);  },

    f_render_view: function (h) { this._f_render_view(h); },
    f_render_edit: function (h) { this._f_render_edit(h); },

    f_reset_price_edit: function (h) { this._f_reset_price_edit(h); },
    f_reset_price_view: function (h) { this._f_reset_price_view(h); },

    f_mode_indiv: function (m) { this._f_mode_indiv(m); },
    f_mode_group: function (m) { this._f_mode_group(m); },

    fprice_tab_add_range: function (n, a, is_price_tab) { this._fprice_tab_add_range(n, a, is_price_tab); },
    fprice_tab_delete_range: function (n, a) { this._fprice_tab_delete_range(n,a); },
    fprice_tab_update_range: function (ns, rangIdx, sel) { this._fprice_tab_update_range(ns, rangIdx, sel); },

    fprice_tab_add_nb: function (ns, i, n, max) { this._fprice_tab_add_nb(ns,i,n, max); },
    fprice_tab_delete_nb: function (ns, i, n) { this._fprice_tab_delete_nb(ns,i,n); },
    fprice_tab_age_update_nb: function (ns, i, n, el) { this._fprice_tab_age_update_nb(ns, i, n, el); },
    fprice_tab_update_nb: function (ns,  n, el) { this._fprice_tab_update_nb(ns,  n, el); },

    fprice_set_value: function (ns, i, n, el) { this._fprice_set_value(ns, i, n, el); },
}

