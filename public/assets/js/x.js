

/*
**************************************
***** AM-JS - AhmedM
***** Jan 2024
**************************************
*/

var _XDISABLE    = 1;
var _XHIDE       = 2;

//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
function _X_ ( lang ){
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

            var µ = this;


            // ===== configuration
            µ._api_BASE = '/ajax/';
            µ._lang        = (lang ? lang : 'en');
            µ._org_id      = 0;
            µ._org_name    = '';
            µ._org_logo    = '';



                  // ===== Global Model
            µ.DATA = {};      // dom cache
            µ.DOM = {};       // dom cache
            µ.LABEL = {};     // labels translation
            µ.META = {};      // meta data manager: store / retrieve
            µ.MODAL = {};     // form modals
            µ.FORM = {};      // forms
            µ._DT_ = {};      // datatable manager
            µ._FC_ = {};      // fullcalendat manager

            µ._FILTER_ = {};

      µ.ToastAuto = null;
      µ.ToastStatic = null;


      // // Add header to ajax for the CSRF check
      // $.ajaxSetup({
      //                   headers: {
      //                               'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content'),
      //                               'Accept-Language': µ._lang
      //                               },
      //                   });

      //........................
      µ.$ = function (e) { if (!µ.DOM[e]) µ.DOM[e] = $(e); return µ.DOM[e]; }
      µ.log = function (s) { console.log('::::: ' + s); }

      µ._is_function = function (fstr) {

            if (typeof window[fstr] === 'function') return true;
            return false
            }



      µ.f_random_str = function(length) {
      //.....................................

            const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            let result = '';
            const charactersLength = characters.length;

            for (let i = 0; i < length; i++) {
                  result += characters.charAt(Math.floor(Math.random() * charactersLength));
                  }

            return result;
      }


      //----------------------------------------------------------------
      // Labels Management
      //----------------------------------------------------------------
      µ._flb_add = function (lblist) {
      // . . . . . . . . . . . . . . . . . . . .
            for (var lk in lblist) {
                  var lb = lblist[lk];
                  µ.LABEL[lk] = lb;
            }
      }

      µ._flb_get = function (klb) {
      // . . . . . . . . . . . . . . . . . . . .

            if (klb && µ.LABEL[klb]) { return µ.LABEL[klb]; };
            return '?Label ' + klb + '';
      }




      //---------------------------------------------------------
      // Toast Management
      //----------------------------------------------------------------

      µ._XToast = Swal.mixin({
            toast: true,
            //animation: false,
            position: 'bottom',
            iconColor: 'white',
            customClass: {
                  popup: 'colored-toast',
                  },
            showConfirmButton: false,
            timer: 1500,
            showCloseButton: true,
            width: '70%',
            timerProgressBar: true,
            didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                  }
            });


      //---------------------------------------------------------
      // Confirm Management
      //----------------------------------------------------------------

      µ._XConfirm = Swal.mixin({
            showConfirmButton: true,
            showCancelButton: true,
            //confirmButtonText: "Confirm",
            width: '70%',
            })

      µ._ftoast_success       = function (_title, _text, _cbk) { µ._ftoast('success', _title, _text, _cbk); }
      µ._ftoast_info          = function (_title, _text, _cbk) { µ._ftoast('info', _title, _text, _cbk); }
      µ._ftoast_warning       = function (_title, _text, _cbk) { µ._ftoast('warn', _title, _text, _cbk); }
      µ._ftoast_error         = function (_title, _text, _cbk) { µ._ftoast('error', _title, _text, _cbk); }
      µ._ftoast_question      = function (_title, _text, _cbk) { µ._ftoast('question', _title, _text, _cbk); }

      µ._ftoast = function(_type, _title, _text, _cbk){
      //.....................................................

            µ._XToast.fire({
                  icon: _type,
                  title: _title,
                  text: _text,
                  position: ( _type=='error' ? 'top' : 'bottom' ),
                  timer: ( _type=='error' ? 5000 : 1500 ),
                  background: (µ.SWAL_COLORS[_type] ? µ.SWAL_COLORS[_type].background : '#000'),
                  });
            }//_ftoast

      µ._fconfirm_success = function (_title, _text, _cbk) { µ._fconfirm('success', _title, _text, _cbk); }
      µ._fconfirm_info = function (_title, _text, _cbk) { µ._fconfirm('info', _title, _text, _cbk); }
      µ._fconfirm_warning = function (_title, _text, _cbk) { µ._fconfirm('warn', _title, _text, _cbk); }
      µ._fconfirm_error = function (_title, _text, _cbk) { µ._fconfirm('error', _title, _text, _cbk); }

      µ._fconfirm = function(_type, _title, _text, _cbk){
      //.....................................................

            µ._XConfirm.fire({
                  icon: _type,//'question',
                  title: _title,
                  text: _text,
                  //position: ( _type=='error' ? 'top' : 'bottom' ),
                  //timer: ( _type=='error' ? 5000 : 1500 ),
                  //background: (µ.SWAL_COLORS[_type] ? µ.SWAL_COLORS[_type].background : '#000'),
            }).then((result) => {
                  if (!result.isConfirmed) {
                        console.log('XXXXX Confirm failled ...');
                        return;
                        }
                  if (_cbk) {
                        console.log('::::: SWAL cbk');
                        _cbk();
                        }

            });;


            }//_fconfirm


      µ.SWAL_COLORS = {
            success:    { color: '#155724', background: '#d4edda', border: '#c3e6cb' },
            info:       { color: '#0c5460', background: '#d1ecf1', border: '#bee5eb' },
            warning:    { color: '#856404', background: '#fff3cd', border: '#ffeeba' },
            error:      { color: '#721c24', background: '#f8d7da', border: '#f5c6cb' },
            };

      µ._f_swal = function (_type, _title, _text, _cbk) { µ._f_swalert(_type, _title, _text, false, _cbk); }
      µ._f_swco = function (_title, _text, _cbk) { µ._f_swalert('question', _title, _text, true, _cbk); }
      µ._f_swalert = function (_type, _title, _text, _confirm, _cbk) {
            // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

            const Toast = Swal.mixin({
                  //toast: true,
                  //position: 'top-end',
                  showConfirmButton: false,
                  timer: 1111,
                  grow: 'fullscreen',
                  background: (µ.SWAL_COLORS[_type] ? µ.SWAL_COLORS[_type].background : '#000'),
                  padding: '15px',

                  timerProgressBar: true,
                  didOpen: (toast) => {
                        toast.addEventListener('mouseenter', Swal.stopTimer)
                        toast.addEventListener('mouseleave', Swal.resumeTimer)
                  }
            });

            Swal.fire({
                  icon: (µ.SWAL_COLORS[_type] ? _type : false),
                  title: _title,
                  html: _text, //html: '<div class="alert alert-success">This is HTML content</div>'
            }).then((result) => {

                  if (_cbk) {
                        console.log('::::: SWAL cbk');
                        _cbk();
                  }

                  if (_confirm && result.isConfirmed) {
                        console.log('::::: SWAL Confirmed');
                        //Swal.fire('Saved!', '', 'success')
                  }

            });
      }



      //-----------------------------------------------------------------------
      // API Manager
      //-----------------------------------------------------------------------
      µ._fajax_get      = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('GET',     uri, data, f_ok, f_err, _no_cache); }
      µ._fajax_delete   = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('DELETE',  uri, data, f_ok, f_err, _no_cache); }
      µ._fajax_post     = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('POST',    uri, data, f_ok, f_err, _no_cache); }
      µ._fajax_put      = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('PUT',     uri, data, f_ok, f_err, _no_cache); }
      µ._fajax_patch    = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('PATCH',   uri, data, f_ok, f_err, _no_cache); }
      µ._fajax_dt       = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('GET',     uri, data, f_ok, f_err, _no_cache); }
      µ._fajax_list     = function (uri, data, f_ok, f_err, _no_cache) { return µ._f_ajax('GET',     uri, data, f_ok, f_err, _no_cache); }

      µ._f_ajax = function (_method, _uri, _data, _cb_success, _cb_error, _no_cache) {
      // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

            console.info('<<<API>>> ' + '[' + _method + '] [' + _uri + '] '
                  //+ (_data ? (' ### ' + JSON.stringify(_data) + ' ###') : '')
                  );

            µ._f_clear_feedback('');

            var r = {
                  url:        _uri,
                  method:     _method,
                  //data:       _data,

                  success: function (resp) {
                        //µ._f_wait_off();
                        if (_cb_success) _cb_success(resp);
                  },

                  error: function ( /* jqXHR */ jqXHR, /* String */ textStatus, /* String */ errorThrown) {

                       var resp = jqXHR.responseJSON;

                        //µ._f_wait_off();
                        var err_msg = ((jqXHR.responseJSON && jqXHR.responseJSON.message) ? jqXHR.responseJSON.message : '') + ' (' + textStatus + ')(' + errorThrown + ')';
                        console.log('### AJAX ERROR: ' + err_msg );

                        // Error 401 : Expired session
                        if( jqXHR.status === 401 ){
                              µ._ftoast('error', µ.LABEL.LB_AP_SESSION_EXPIRED_TIT, µ.LABEL.LB_AP_SESSION_EXPIRED_MSG);
                              setTimeout(function(){
                                  window.location.reload();
                                //   window.location.href = '/';
                                        },
                                1000);
                              return;
                              }


                        // Error 403 : Not authorized
                        if( jqXHR.status === 403 ){
                              µ._ftoast('error', µ.LABEL.LB_AP_NOT_AUTHORIZED_TIT, resp.message);
                              return;
                              }


                         // Error 404 : Resource not found
                        if( jqXHR.status === 404 ){
                              µ._ftoast('error', µ.LABEL.LB_AP_NOT_FOUND_ERROR_TIT, resp.message);
                              return;
                              }


                         // Error 422 : Validation errors
                        if( jqXHR.status === 422 ){
                              µ._ftoast('error', µ.LABEL.LB_AP_VALIDATION_ERROR_TIT, resp.message);
                              if (_cb_error) _cb_error( jqXHR, textStatus, errorThrown );
                              return;
                              }

                         // Error 500 : Internal Server Error
                        if( jqXHR.status === 500 ){
                              var err_tit = µ.LABEL.LB_AP_INTERNAL_ERROR_TIT;
                              var err_msg = µ.LABEL.LB_AP_INTERNAL_ERROR_MSG;
                              if (resp.message && (resp.message.code == 5001)){
                                    var err_tit = µ.LABEL.LB_AP_RIGHT_ERROR_TIT;
                                    var err_msg = µ.LABEL.LB_AP_RIGHT_ERROR_MSG;
                                    }

                              µ._ftoast('error', err_tit, err_msg );
                              return;
                              }

                        if (_cb_error) _cb_error( jqXHR, textStatus, errorThrown );
                        else {
                              _x_.f_log('===== Error Open ' + errorThrown);
                              }


                        }

                  }; // r

            //if( _no_cache ) r['cache'] = false;

            if (_data) r['data'] = _data;

            //µ._f_wait_on();
            $.ajax(r);
      }

      µ._f_error_feedback = function (errors, prefix) {
      //...............................................

            for(var prop in errors){ var vf = prefix + prop;
                  var err_html = '<i class="fa-solid fa-triangle-exclamation"></i> ' + errors[prop].join('<br>');
                  µ.$('#' + vf).removeClass('is-invalid').addClass('is-invalid');
                  µ.$('#' + vf + '_error').html( err_html);
                  µ.log('Feedback Error: <' + vf + '> ' + err_html);
                  }


      }


      µ._f_clear_feedback = function ( _scope ) {
      //-----------------------------------
            var scope = _scope ? _scope : '';
            // --- clear data validation errors
            $( scope + ' .is-invalid').removeClass('is-invalid');
            // --- // validation clear

            $(scope + 'invalid-feedback').html('');

      }
      //----------------------------------------------------------------












      µ._f_app_init = function(options){
      //.................................

            if (options) {
                  for (var o in options) {
                        µ[o] = options[o];
                        }
                  }

            µ.ref_currency = µ._org_ref_currency ? µ._org_ref_currency : '???'
            µ.sec_currency = µ._org_sec_currency ? µ._org_sec_currency : '???'



            // Add header to ajax for the CSRF check
            $.ajaxSetup({
                  headers: {
                        'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content'),
                        'Accept-Language': µ._lang,
                        'X-Front-Type-Id': µ._front_app_id
                  },
            });

            // Bootstrap Page JS
            $(document).ready(function () {

                  // µ.ToastAuto       = bootstrap.Toast.getOrCreateInstance(document.getElementById('toastAuto'), {});
                  // µ.ToastStatic     = bootstrap.Toast.getOrCreateInstance( document.getElementById('toastStatic'), {autohide:false} );

                  dayjs.extend(window.dayjs_plugin_localizedFormat);
                  dayjs.locale( µ._lang);

                        try {
                              if (typeof fcbk_page_ready === 'function') {

                                    $('a[data-bs-toggle="tab"]').on('shown.bs.tab', function (e) {
                                          //..................................
                                          var newtab = e.target.hash.replace('#', ''); // newly activated tab
                                          var oldtab = e.relatedTarget; // previous active tab
                                          µ.log("<<<TAB>>> " + newtab);


                                          try {
                                                var ftab = eval('f' + newtab);
                                                if (typeof ftab === 'function') { ftab(); }
                                          }
                                          catch (errtab) {
                                                //console.log(errtab);
                                          }


                                    });
                                    $('a[data-bs-toggle="pill"]').on('shown.bs.tab', µ._f_tab_shown );

                                    µ.log('>>> Page callback >>> fcbk_page_ready');
                                    fcbk_page_ready();
                                    }
                              } catch (error) {
                                    console.log(error);
                               }

                        });
      }// _f_app_init


      µ._f_tab_shown = function(e) {
      //..................................
                  var newtab = e.target.hash.replace('#',''); // newly activated tab
                  var oldtab = e.relatedTarget; // previous active tab
                  µ.log("<<<TAB>>> " + newtab  );


                  try{
                        var ftab = eval('f' + newtab);
                        if(typeof ftab === 'function'){ ftab(); }
                        }
                  catch(errtab){
                        //console.log(errtab);
                        }


                  }





      µ._f_form_set = function (data, props, prefix, to_disable) {
            //........................................................

            //for (var i = 0; i < props.length; i++) { //props.forEach(prop => {
            $.each(props, function (index, prop) {
                  //var prop = props[i];
                  var prop_val = data[prop];
                  var prop_el_id = prefix + prop;
                  var prop_dom = $('#' + prop_el_id);
                  var checkbox_prop_dom = document.getElementById('_' + prop_el_id);

                  var disable = 0;
                  if (to_disable && to_disable[prop]) disable = to_disable[prop];


                  prop_dom.val(prop_val);
                  if (disable != _XHIDE) prop_dom.prop('disabled', (disable ? true : false));


                  var div = $(prop_dom).parent();//$('#'+prefix + prop)
                  if (disable == _XHIDE) div.hide();
                  else div.show();


                  // ===== if is flatpicker
                  if ( µ.DATEPICKER[prop_el_id] ) {
                        var fpk = µ.DATEPICKER[prop_el_id];
                        prop_dom.prop('disabled', (disable ? true : false));

                        fpk.setDate(data[prop]);
                        }//flatpicker


                  // ===== if is checkbox
                  else if (checkbox_prop_dom && checkbox_prop_dom.type == 'checkbox') {
                        checkbox_prop_dom.checked = ((parseInt(data[prop]) > 0) ? true : false);
                        if (disable != _XHIDE) $(checkbox_prop_dom).prop('disabled', (disable ? true : false));
                        // else $(checkbox_prop_dom).parent().hide();
                        prop_dom.val(prop_val);
                        }//checkbox


                  // ===== if is tomeselect
                  else if ( µ.TOMSELECT[prop_el_id] ) {
                        var ts = µ.TOMSELECT[ prop_el_id];

                        var ts_selected = ts.getValue();

                        // si deja selected nothing to do !!!
                        if( ts_selected == prop_val){
                              // Deja selected - rien à faire
                              }

                        // si id-value est dans cache c'est bon
                        else if (µ.TOMSELECT_DATA[prop_el_id]  && µ.TOMSELECT_DATA[ prop_el_id][ prop_val ] ){
                              ts.setValue(prop_val, true);
                              }

                        // ajax si pas dans cache
                        else if ( µ.TOMSELECT_URL[ prop_el_id] && prop_val ){
                              µ.log('>>>>> TomSelet Ajax Load for Set: <' + prop_el_id + '>');
                              _x_.fajax_get( µ.TOMSELECT_URL[ prop_el_id] + prop_val, '',

                                    function (resp) {
                                          var obj_data = resp.payload;
                                          ts.clear(true); ts.clearOptions();
                                          ts.addOption( obj_data );
                                          µ.TOMSELECT_DATA[ prop_el_id] = {};
                                          µ.TOMSELECT_DATA[ prop_el_id][obj_data.id] = obj_data;
                                          ts.setValue( prop_val, true );
                                          },

                                    function ( jqXHR, textStatus, errorThrown ) { _x_.f_log('===== Error Open ' + errorThrown); }
                                    );
                              }
                        else ts.setValue(data[prop], true);

                        if (disable == _XDISABLE) ts.disable();
                        else if (disable != _XHIDE) ts.enable();


                        }//tomeselect

                  // if other fornm-controls
            });

      }




      µ._f_form_get = function (props, prefix) {
      //........................................................

            var d = {};
            for (var i = 0; i < props.length; i++) {
                  var prop = props[i];
                  var prop_el_id = prefix + prop;
                  var el = $('#' + prefix + prop); if (el && el.length) el = el[0];

                  //if (el && !$(el).prop('disabled')) { d[prop] = $('#' + prefix + prop).val(); }
                  var prop_val = '';
                  if (µ.TOMSELECT[prop_el_id] || µ.TOMSELECT_URL[prop_el_id]) { var ts = µ.TOMSELECT[prop_el_id];
                        prop_val = ts.getValue();
                        }
                  else{
                        prop_val = $(el).val();
                        }

                  d[prop] = prop_val;
                  }

            return d;

            }

      //-----------------------------------------------------------------------
      // DataTable Management
      //-----------------------------------------------------------------------

      µ._fdt_row_data = function(dt, el){
      //.............................

            //var parentRow = $(el).closest("tr").prev()[0];
            var parentRow = $(el).closest("tr")[0];
            var rowData = dt.row(parentRow).data();
            return rowData;
            }


      µ._fdt_reload = function ( dt ){
      //.....................................

            dt.draw();

            }


      µ._fdt_date = function ( d ){
      //.....................................

            var dt = dayjs(d).format('llll');
            return dt;

            }

      µ._fdt_date_sm = function ( d ){
      //.....................................

            var dt = dayjs(d).format('lll');
            return dt;

            }


      µ.fdt_date_only_sm = function ( d ){
      //.....................................

            var dt = dayjs(d).format('L');
            return dt;

            }



      µ._fdt_email = function ( d ){
      //.....................................
            return '<i class="fa-regular fa-envelope"></i> ' + d;
            }


      µ._fdt_tel = function ( d ){
      //.....................................
            return '<i class="fa-solid fa-phone-volume"></i> ' + d;
            }


      µ._fdt_id = function ( d ){
      //.....................................
            return '<p class="text-center fs-sm fw-lighter text-secondary">#' + d + '</p>';
            }

      µ._fdt_state = function ( d ){
      //.....................................
            var s = '', cl ='disabled', lb = 'Title text ??';

            switch( parseInt(d)){
                  case 1: cl='active'; lb = 'Active'; break;
                  case 2: cl='disabled'; lb = 'Disabled'; break;
                  case 3: cl='suspended'; lb = 'Suspended'; break;
                  case 9: cl='deleted'; lb = 'Closed';        break;// End + Terminate
                  }

            return '<div class="text-center align-middle"><span class="status-dot ' + cl + ' me-2" data-bs-toggle="tooltip" title="' + lb + '"></span></div>';
            }


      µ._f_date_ux = function(d){
      //.............................
            var _d = dayjs(d).locale(µ._lang);
            var res = _d.format('D MMM YY');
            if('en' == µ._lang) res = _d.format('MMM D YYYY');
            return res;
            }




      //============= TomSelect ====================


      µ.TOMSELECT = {};
      µ.TOMSELECT_URL = {};
      µ.TOMSELECT_DATA = {};

      µ._f_tomselect = function (eid, url) {
      //---------------------------------------

            µ._f_tomselect_preload(eid, url);

            }


      µ._f_tomselect_config = function( options ){
      //..................................

            var icon = '<i class="fa-regular fa-lightbulb"></i>';
            if(options && options.icon) icon = options.icon;

            var config = {
                  "valueField": "id",
                  "labelField": "name",
                  "searchField": "name",
                  "plugins" : [
                        "clear_button",
                        "remove_button"//remove_button:{title:'Remove this item',}
                        ],
                  "options" : {},
                  "render": {
                        "option": function (data, escape) {
                              return '<div><span class="text-body-tertiary fs-sm">[#' + data.id + ']</span>&nbsp; <span class="fw-bolder text-primary-emphasis"> ' + icon + ' ' + escape(data.name) + '</span></div>';
                        },
                        "item": function (data, escape) {
                              return '<div><span class="text-body-tertiary fs-sm">[#' + data.id + ']</span>&nbsp; <span class="fw-bolder text-primary-emphasis"> ' + icon + ' ' + escape(data.name) + '</span></div>';
                        }
                  },
                  }

            if(options){ for(var prop in options) { config[ prop ] = options[prop]; }; }

            return config;
            }


      // core tomselect methos
      µ._f_tomselect_core = function (eid, url, options) {
      //-----------------------------------------------------------------

            //console.log('[*TomSelect*] Core <' + eid + '> ' + (url ? ('URL ['+url+']') : '---') + ' ... ');



            var config = µ._f_tomselect_config(options); //options; //JSON.parse(JSON.stringify(options));
            // config['plugins'] = [ 'clear_button', 'remove_button'} ];//remove_button:{title:'Remove this item',

            // if ajax url
            if(url){

                  config['_uri_'] = url;

                  if( !config['load'])
                  config['load'] = function(query, callback) {var self = this;
                        _x_.fajax_get(self.settings._uri_, { "filter": query, }, function (resp) { self.clearOptions(); callback(resp.payload); });
                        };


                  if (!config['onFocus'])
                  config['onFocus'] = function () { this.load('_NULL_'); };
                  }

            config.onLoad = function(data){
                  var self = this;
                  µ.TOMSELECT_DATA[eid] = {};

                  // clear dom data
                  let cleanedData = data.map(item => {
                              let newItem = {};

                              // Copier uniquement les propriétés qui ne commencent pas par $
                              Object.keys(item).forEach(key => {
                                    if (!key.startsWith('$')) {
                                          if (typeof item[key] !== 'object')
                                          newItem[key] = item[key];
                                          }
                                    });
                              return newItem;
                              });

                  if ( data && data.length) {
                        cleanedData.forEach(function (option) {
                              var key = option[self.settings.valueField ];
                              µ.TOMSELECT_DATA[eid][key] = option;
                              });
                        }
                  }


            µ.TOMSELECT[eid] = new TomSelect("#" + eid, config);

            if (url) µ.TOMSELECT_URL[eid] = url;



            return µ.TOMSELECT[eid];

      }//_f_tomselect_core



      // core tomselect methos
      µ._f_tomselect_preload = function (eid, url, options) {
      //-----------------------------------------------------------------

            _x_._fajax_list(url, '', function (resp) {

                        var tom_data = resp.payload;

                        µ._f_tomselect_core( eid, '', {
                                    valueField: "id",       // The field representing the value
                                    labelField: "name",     // The field representing the label displayed
                                    searchField: ["name"],  // Field(s) to search through

                                    options: tom_data           // Pass the data directly to the options parameter
                                    });

                  });//_x_._fajax_list


      }//_f_tomselect_create


      // Create TomSelect from Meta Data Cache
      µ._f_tomselect_meta = function (eid, meta, _name) {
      //---------------------------------------

            var tom_data = this._fmt_list(meta);
            var name = (_name ? _name : 'name');

            µ._f_tomselect_core(eid, '', {
                        valueField: "id",       // The field representing the value
                        labelField: name,       //"name",     // The field representing the label displayed
                        searchField: ["name"],  // Field(s) to search through

                        options: tom_data       // Pass the data directly to the options parameter
                        });
            }

      // Create TomSelect from JSON Data input
      µ._f_tomselect_json = function (eid, json_data, key_value, key_label) {
      //-----------------------------------------------------------

            var tom_data = json_data;

            µ._f_tomselect_core(eid, '', {
                  valueField: key_value,       // The field representing the value
                  labelField: key_label,     // The field representing the label displayed
                  searchField: [key_label],  // Field(s) to search through

                  options: tom_data           // Pass the data directly to the options parameter
            });
            }


      µ.xxxAMxxx_f_tomselect_set_data = function (eid, newOptions, sel_id) {
      //---------------------------------------
            // var tom = document.getElementById('' + eid);tom = tom.tomselect;
            var tom = µ.TOMSELECT[eid];

            ts.clear(true); tom.clearOptions();
            µ.TOMSELECT_DATA[eid] = {};

            // Add new options
            newOptions.forEach(function (option) {
                  var add = tom.addOption(option);

                  var key = option[tom.settings.valueField];
                  µ.TOMSELECT_DATA[eid][key] = option;
                  });

            tom.setValue(sel_id);

            return;
            }


      µ._f_tomselect_disable_data = function (eid, id_list) {
      //---------------------------------------

            // var tom = document.getElementById('' + eid);tom = tom.tomselect;
            var tom = µ.TOMSELECT[eid];


            // Disable options
            id_list.forEach(function (id) {

                  var optionElement = tom.getOption(id);

                  // Disable the newly added option
                  if (optionElement) {
                        optionElement.setAttribute('disabled', true);
                        optionElement.classList.add('disabled');
                        }
                  });

            return;
            }







       µ._f_tomselect_country = function(eid, data_country) {
      //..................................

            //console.log('Ajax TomSelect Country <' + eid + '> ... ');

            var settings = {
                  onInitialize: function () {
                        // if( sel_proson_id )this.setValue( sel_proson_id );
                        },

                  //maxItems : 1,
                  valueField: 'code',
                  labelField: 'name',
                  searchField: ['name'],

                  options: data_country, //vCountyList,
                  // custom rendering function for options
                  render: {
                        option: function (data, escape) {
                              var icon = '<img src="/assets/lib/flagkit/Assets/PNG/' + data.code + '.png" />';
                              return '<div class="row">'
                                    + '<div class="col-sm-8">' + icon
                                    + '&nbsp;'
                                    + '<span class=" fw-bold text-primary-emphasis"> ' + escape(data.name) + '</span>'
                                    + '&nbsp;&nbsp;<span class="fw-light text-secondary"  style="font-size:9pt;"><i class="fa-solid fa-earth-africa"></i> ' + escape(data.region) /*+ ' / ' + escape(data.sub_region)*/ + '</span></div>'
//                                    + '<div class="col-sm-4"><span class="fw-light text-secondary" style="font-size:8pt;"> [' + data.code + '] <i class="fa-solid fa-coins"></i> ' + escape(data.currency) + ' ' + escape(data.phone_code) + '</span></div>' +
                                    + '<div class="col-sm-4"><span class="fw-light text-secondary" style="font-size:8pt;"> <span class="fs-sm fw-bold">' + data.code + '</span>  ' + escape(data.phone_code) + '</span></div>' +
                                    '</div>';
                        },
                        item: function (data, escape) {
                              var icon = '<img src="/assets/lib/flagkit/Assets/PNG/' + data.code + '.png" />';
                              //return '<div><span class="fw-bold text-primary-emphasis">' + icon + ' &nbsp; ' + escape(data.name) + '</span> &nbsp;-&nbsp; <span class="text-secondary fw-light"  style="font-size:8pt;"><i class="fa-solid fa-earth-africa"></i> ' + escape(data.region) + ' / ' + escape(data.sub_region) + '</span></div>';
                              return '<div><span class="fw-bold text-primary-emphasis">' + icon + ' &nbsp; ' + escape(data.name) + '</span> &nbsp; <span class="text-secondary fw-light"  style="font-size:8pt;"><i class="fa-solid fa-earth-africa"></i> ' + escape(data.region) + '</span></div>';
                              }
                        }

                  };// settings

            // µ.TOMSELECT[eid] = new TomSelect('#' + eid, settings);
            return µ._f_tomselect_core(eid, '', settings);

            }


      µ._f_tomselect_currency = function(eid, data_currency) {
            //..................................

            //console.log('Ajax TomSelect Country <' + eid + '> ... ');

            var settings = {
                  onInitialize: function () {
                        // if( sel_proson_id )this.setValue( sel_proson_id );
                        },

                  //maxItems : 1,
                  valueField: 'code',
                  labelField: 'name',
                  searchField: ['name'],

                  options: data_currency, //vCurrencyList,
                  // custom rendering function for options
                  render: {
                        option: function (data, escape) {
                              //var icon = '<img src="/assets/lib/flagkit/Assets/PNG/' + data.code + '.png" />';
                              return '<div class="row">'
                                    + '<div class="col-sm-8">'
                                    + '<span class=" fw-bold text-primary-emphasis" style="font-size:9pt;"><i class="fa-solid fa-coins"></i> <span class="badge text-bg-info" style="font-size:8pt;"> ' + data.code + '</span> ' + escape(data.name) + '</span>'
                                    + '</div>'
                                    + '<div class="col-sm-2"><span class="badge text-bg-secondary" style="font-size:8pt;"> ' + data.symbol + '</span></div>'
                                    + '<div class="col-sm-2"><span class="badge text-bg-primary" style="font-size:8pt;">' + escape(data.symbol_native) + '</span></div>' +
                                    '</div>';
                        },
                        item: function (data, escape) {//var icon = '<img src="/assets/lib/flagkit/Assets/PNG/' + data.code + '.png" />';
                              return '<div><span class="fw-bold text-primary-emphasis"><i class="fa-solid fa-coins"></i> <span class="badge text-bg-info" style="font-size:8pt;"> ' + data.code + '</span> &nbsp;&nbsp; ' + escape(data.name) + '</span> &nbsp;&nbsp;  <span class="badge text-bg-secondary" style="font-size:8pt;"> ' + data.symbol + '</span>  &nbsp;&nbsp;<span class="badge text-bg-primary" style="font-size:8pt;">' + escape(data.symbol_native) + '</span></div>';
                        }
                  }


            };// settings


            // µ.TOMSELECT[eid] = new TomSelect('#' + eid, settings);
            return µ._f_tomselect_core(eid, '', settings);

      }





      µ.f_checkbox_toggle = function(el){
      //...................................
            var cbx = $('#'+el.id.substring(1) );
            if(el.checked) cbx.val(1);
            else cbx.val(0);

            //console.log('> > >  CheckBox <' + el.id + '>: ' + cbx.val());

            }





      //-----------------------------------------
      // META DATA MANAGER:  load by resource / fields + give access
      // . add meta array by type
      // . get object of meta entity by type & id
      // . get value  of meta entity by type, id, and property
      //-----------------------------------------


      µ._fmt_set = function (meta, list, idkey) {
            // . . . . . . . . . . . . . . . . . . .

            var kid = (idkey ? idkey : 'id');
            if (!µ.META[meta]) µ.META[meta] = { data: list, idkey: kid, idmap: {} };

            for (var i = 0; i < list.length; i++) {
                  var om = list[i];
                  µ.META[meta].idmap[om[kid]] = i;
            }
      }

      µ._fmt_get = function (meta, id) {
            // . . . . . . . . . . . . . . . . . . .

            var kx = µ.META[meta].idmap[id];
            if (!kx && kx != 0) { µ.log('### Meta error: No map id <' + id + '> in meta <' + meta + '>'); return null; }
            var kv = µ.META[meta].data[kx];
            if (!kv) { µ.log('### Meta error: No index <' + kx + '> in meta <' + meta + '>'); return null; }

            return kv;
      }


      µ._fmt_list = function (meta) {
            // . . . . . . . . . . . . . . . . . . .

            var kx = µ.META[meta];
            var kv = µ.META[meta].data;
            if (!kv) { µ.log('### Meta error: No meta  <' + meta + '>'); return null; }

            return kv;
      }

      µ._fmt_prop = function (meta, id, prop) {
            // . . . . . . . . . . . . . . . . . . .

            var om = µ._fmt_get(meta, id);
            if (!om) return null;

            var pv = om[prop];
            if (!pv) { µ.log('### Meta error: No property <' + prop + '> in meta <' + meta + '@' + id + '>'); return null; }

            return pv;
      }
      //-----------------------------------------


// Format number
     µ._f_mnt = function (nbr) {

      var locale = 'fr-FR';
      if( µ._lang == 'en' ){
                  locale = 'en-EN';
                  }

      return nbr.toLocaleString(locale, {
                 minimumFractionDigits: 2,
                 maximumFractionDigits: 2
                  });

      }



/**
 * FlatPickr  DateTime Picker
 */

      µ.DATEPICKER = {};

      µ._fdate_picker = function (el) {
      //......................................

            var dateFormat = "Y-m-d";

            var options = {
                  locale : µ._lang,
                  weekNumbers: true,
                  showMonths: 1,
                  altInput: true,
                  dateFormat: "Y-m-d",
                  allowInput: true,
                  };

            if (µ._lang == 'fr') options['altFormat'] = "d/m/Y";
            else options['altFormat'] = "Y-m-d";


            µ.DATEPICKER[el] = flatpickr("#"+el, options);
            }

      µ._f_tomselect_view_person = function (data, escape) {
      //......................................

                  var typ_icon, detail, fullname, flag;

                  // if (parseInt(data.is_moral)) {
                  //       typ_icon = '';
                  //       detail = data.legal_code;
                  //       fullname = typ_icon + ' ' + escape(data.fullname);
                  // }
                  // else {
                  // }
                        typ_icon = '<i class="fa-solid fa-person fa-xl"></i>';
                        employer = '';

                        if (parseInt(data.is_group)) {
                              typ_icon = '<i class="fa-solid fa-people-group fa-xl"></i>';
                              employer = '<span class="fs-sm text-warning-emphasis"><i class="fa-regular fa-building fa-xl"></i> ' + data.legal_name + '</span> ';
                              }
                        flag = '<img width="16" src="/assets/lib/flagkit/Assets/PNG/' + data.birth_country_code + '.png" />';

                        detail = '<i class="fa-solid fa-calendar-days"></i> <b>' + _x_.fdt_date_only_sm(data.birth_date) + '</b> ' + flag + ' (' + data.birth_country_code + ')';
                        fullname = employer + typ_icon + ' ' + escape(data.fullname);


                  return '<div><small class="d-none text-body-tertiary">[#' + data.id + ']</small> ' +
                        '<span class="fw-bold text-primary-emphasis">' + fullname + '</span>' +
                        '&nbsp;&nbsp;&nbsp;' +
                        '<span class="_fw-light text-secondary-emphasis"> ' + detail + '</span> | ' +
                        '<span class="ms-2 text-warning-emphasis"> ' + µ._fdt_email(data.email) + ' </span> | ' +
                        '<span class="ms-2 text-info-emphasis"> ' + µ._fdt_tel(data.tel_1) + ' </span>' +
                        '</div>';

      } // _f_tomselect_view_person



      µ._f_tomselect_view_person_moral = function (data, escape) {
      //......................................

                  var typ_icon, detail, fullname, flag;

                        typ_icon = '<i class="fa-regular fa-building fa-xl"></i>';
                        detail = data.legal_code;
                        fullname = typ_icon + ' ' + escape(data.fullname);
                  // if (parseInt(data.is_moral)) {
                  // }
                  // else {
                  //       typ_icon = '<i class="fa-solid fa-person fa-xl"></i>';
                  //       if (parseInt(data.is_group)) typ_icon = '<i class="fa-solid fa-people-group fa-xl"></i>';
                  //       flag = '<img width="16" src="/assets/lib/flagkit/Assets/PNG/' + data.birth_country_code + '.png" />';

                  //       detail = '<i class="fa-solid fa-calendar-days"></i> <b>' + _x_.fdt_date_only_sm(data.birth_date) + '</b> ' + flag + ' (' + data.birth_country_code + ')';
                  //       fullname = typ_icon + ' ' + escape(data.fullname);
                  // }


                  return '<div><small class="d-none text-body-tertiary">[#' + data.id + ']</small> ' +
                        '<span class="fw-bold text-primary-emphasis">' + fullname + '</span>' +
                        '&nbsp;&nbsp;&nbsp;' +
                        '<span class="_fw-light text-secondary-emphasis"> ' + detail + '</span> | ' +
                        '<span class="ms-2 text-warning-emphasis"> ' + µ._fdt_email(data.email) + ' </span> | ' +
                        '<span class="ms-2 text-info-emphasis"> ' + µ._fdt_tel(data.tel_1) + ' </span>' +
                        '</div>';

      } // _f_tomselect_view_person

      // text color person
      µ._fdt_txtcol_person = function(r) {
            //--------------------------------

            var is_moral = parseInt(r.is_moral||0);
            var is_group = parseInt(r.is_group||0);

            if (is_moral > 0) return 'text-warning-emphasis';

            if (is_group) return 'text-info-emphasis';

            return 'text-primary-emphasis';

      }


}; // ¤¤¤¤¤¤¤¤¤¤¤¤¤ Enf of Class ¤¤¤¤¤¤¤¤¤¤¤¤


/***************************************
 * .....................................
 * Public Interface
 * .....................................
 ***************************************
 */
_X_.prototype = {

      f_app_init:       function (options)            { this._f_app_init(options); },
      f_log:            function (s)                  { this.log(s); },
      is_function:      function (fstr)               { return this._is_function( fstr); },


      f_error_feedback: function (err, pfx) { this._f_error_feedback(err, pfx) },
      f_clear_feedback: function (scope) { this._f_clear_feedback(scope) },

      ftoast:     function (typ, tit, msg)      { this._ftoast(typ, tit, msg); },
      fconfirm:   function (type, title, text, cbk) { this._fconfirm(type, title, text, cbk); },

      // f_swal: function (type, title, text, cbk) { this._f_swal(type, title, text, cbk); },
      // f_swco: function (title, text, cbk) { this._f_swco(title, text, cbk); },
      // f_swatoast: function (_type, _title, _text, _confirm, _cbk) { this._f_swalert (_type, _title, _text, _confirm, _cbk); },
      // f_xtoast: function (type, title, text, cbk) { this._f_xtoast(type, title, text, cbk); },

      fajax_get:        function (uri, d, f_ok, f_err, _no_cache) { return this._fajax_get(uri, d, f_ok, f_err, _no_cache); },
      fajax_post:       function (uri, d, f_ok, f_err, _no_cache) { return this._fajax_post(uri, d, f_ok, f_err, _no_cache); },
      fajax_put:        function (uri, d, f_ok, f_err, _no_cache) { return this._fajax_put(uri, d, f_ok, f_err, _no_cache); },
      fajax_delete:     function (uri, d, f_ok, f_err, _no_cache) { return this._fajax_delete(uri, d, f_ok, f_err, _no_cache); },
      fajax_list:       function (uri, d, f_ok, f_err, _no_cache) { return this._fajax_list(uri, d, f_ok, f_err, _no_cache); },
      fajax_dt:         function (uri, d, f_ok, f_err, _no_cache) { return this._fajax_dt(uri, d, f_ok, f_err, _no_cache); },

      // labels
      flb_add: function (lblist) { this._flb_add(lblist); },
      flb_get: function (klb) { return this._flb_get(klb); },


      f_meta_set: function (m, l, k) { this._fmt_set(m, l, k); },
      f_meta_get: function (m, k) { return this._fmt_get(m, k); },
      f_meta_list: function (m) { return this._fmt_list(m); },
      f_meta_size: function (m) { return this._fmt_list(m).length; },

     // DT
      fdt_row_data: function (dt, el) { return this._fdt_row_data(dt, el); },
      fdt_reload: function (dt) { this._fdt_reload(dt); },
      fdt_date: function (d) { return this._fdt_date(d); },
      fdt_date_sm: function (d) { return this._fdt_date_sm(d); },
      fdt_date_only_sm: function (d) { return this._fdt_date_only_sm(d); },
      fdt_email: function (d) { return this._fdt_email(d); },
      fdt_tel: function (d) { return this._fdt_tel(d); },
      fdt_id: function (d) { return this._fdt_id(d); },

      // Generic state
      fdt_state: function (d) { return this._fdt_state(d); },
      fdt_txtcol_person: function (d) { return this._fdt_txtcol_person(d); },


      f_form_set: function (d, props, prefix, disable){ this._f_form_set(d, props, prefix, disable); },
      f_form_get: function (props, prefix){ return this._f_form_get(props, prefix); },




      // TomSelect
      f_tomselect : function(eid, url){ this._f_tomselect(eid, url); },
      f_tomselect_core: function (eid, url, cgf) { return this._f_tomselect_core(eid, url, cgf); },

      f_tomselect_preload: function (eid, url) { this._f_tomselect_preload(eid, url); },
      f_tomselect_meta: function (eid, meta, name) { this._f_tomselect_meta(eid, meta, name); },
      f_tomselect_json: function (eid, d, hv, kl) { this._f_tomselect_json (eid, d, kv, kl); },

      f_tomselect_set_data: function (eid, ops, sel_id) { this._f_tomselect_set_data(eid, ops, sel_id); },
      f_tomselect_sync_free: function (uri, data, prop, child, parent, sel_id) { this._f_tomselect_sync_free(uri, data, prop, child, parent, sel_id); },

      /*???*/f_tomselect_disable_data: function (eid, ops) { this._f_tomselect_disable_data(eid, ops); },
      f_tomselect_view_person: function (d, esc) { return this._f_tomselect_view_person(d, esc); },
      f_tomselect_view_person_moral: function (d, esc) { return this._f_tomselect_view_person_moral(d, esc); },
      f_tomselect_country: function (el, data) { return this._f_tomselect_country(el, data); },
      f_tomselect_currency: function (el, data) { return this._f_tomselect_currency(el, data ); },



      f_random_str: function (len) { return this.f_random_str( len); },
      f_mnt: function (n) { return this._f_mnt( n ); },


      fdate_picker: function (el, data) { this._fdate_picker(el, data); },

      f_clone: function (o) { return JSON.parse( JSON.stringify(o) ); },

      //xxxxxxxxxxxxxxxxxxxxxx END  xxxxxxxxxxxxxxxxxxxx
      ___end___ : function(){ return; }
}


/*########################################################################################################
Next :
- session expire detect in all request
- JS page navigation to avoid reload of local sub pages
- check session expire?
*/

function flb(k){ return _x_.LABEL[k]; }
