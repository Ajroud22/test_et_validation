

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
            µ.DATA = {};       // dom cache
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


      // Add header to ajax for the CSRF check
      $.ajaxSetup({
                        headers: { 
                                    'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content'),
                                    'Accept-Language': µ._lang
                                    },
                        });

      //........................
      µ.$ = function (e) { if (!µ.DOM[e]) µ.DOM[e] = $(e); return µ.DOM[e]; }
      µ.log = function (s) { console.log('::::: ' + s); }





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




      µ.f_ico_toast = function(typ){
      //...................................
            var ico = '<i class="fa-solid fa-circle-info"></i>';
            switch(typ){ 
                  case 'info':      ico = '<i class="fa-solid fa-lg fa-circle-info"></i>'; break;
                  case 'warn':      ico = '<i class="fa-solid fa-lg fa-circle-info"></i>'; break;
                  case 'error':     ico = '<i class="fa-solid fa-lg fa-circle-exclamation"></i>'; break;
                  }
            
            return ico;

      }

      µ._f_toast_auto = function (type, title, message) {
      //...........................................

            µ.ToastAuto.hide();
            µ.$('#toast-auto-ico').html( µ.f_ico_toast(type) );
            µ.$('#toast-auto-tit').html(title);
            µ.$('#toast-auto-msg').html(message);

            µ.ToastAuto.show();
      }

      µ._f_toast_static = function (type, title, message) {
      //...........................................

            µ.ToastStatic.hide();
            µ.$('#toast-static-ico').html(µ.f_ico_toast(type));
            µ.$('#toast-static-tit').html(title);
            µ.$('#toast-static-msg').html(message);

            µ.ToastStatic.show();
      }



      //---------------------------------------------------------
      // Alert Management
      //----------------------------------------------------------------
      µ.SWAL_COLORS = {
            success: { color: '#155724', background: '#d4edda', border: '#c3e6cb' },
            info: { color: '#0c5460', background: '#d1ecf1', border: '#bee5eb' },
            warning: { color: '#856404', background: '#fff3cd', border: '#ffeeba' },
            error: { color: '#721c24', background: '#f8d7da', border: '#f5c6cb' },
      };

      µ._XToast = Swal.mixin({
            toast: true,
            position: "bottom",
            showConfirmButton: false,
            timer: 3000,
            animation: false,
            width:'80%',
            timerProgressBar: true,
            didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                  }
            });


      µ._f_xtoast = function(_type, _title, _text, _cbk){
      //.....................................................

            µ._XToast.fire({
                  icon: _type,
                  title: _title,
                  text: _text,
                  background: (µ.SWAL_COLORS[_type] ? µ.SWAL_COLORS[_type].background : '#000'),
                  });
            }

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
      // api mANAGEMENT
      //-----------------------------------------------------------------------
      µ._fajax_get      = function (uri, data, f_ok, f_err) { return µ._f_ajax('GET',  uri, data, f_ok, f_err); }
      µ._fajax_post     = function (uri, data, f_ok, f_err) { return µ._f_ajax('POST', uri, data, f_ok, f_err); }
      µ._fajax_dt       = function (uri, data, f_ok, f_err) { return µ._f_ajax('GET',  uri, data, f_ok, f_err); }

      µ._f_ajax = function (_method, _uri, _data, _cb_success, _cb_error) {
      // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .



            console.info('<<<API>>> ' + '[' + _method + '] [' + _uri + '] '
                  + (_data ? (' ### ' + JSON.stringify(_data) + ' ###') : '')
                  );
      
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
                              µ._f_toast_static('error', µ.LABEL.LB_AP_SESSION_EXPIRED_TIT, µ.LABEL.LB_AP_SESSION_EXPIRED_MSG);
                              return;
                              }


                        // Error 403 : Not authorized
                        if( jqXHR.status === 403 ){
                              µ._f_toast_static('error', µ.LABEL.LB_AP_NOT_AUTHORIZED_TIT, resp.message);
                              return;
                              }


                         // Error 404 : Resource not found
                        if( jqXHR.status === 404 ){
                              µ._f_toast_static('error', µ.LABEL.LB_AP_NOT_FOUND_ERROR_TIT, resp.message);
                              return;
                              }


                         // Error 422 : Validation errors
                        if( jqXHR.status === 422 ){
                              µ._f_toast_static('error', µ.LABEL.LB_AP_VALIDATION_ERROR_TIT, resp.message);
                              return;
                              }

                         // Error 500 : Internal Server Error
                        if( jqXHR.status === 500 ){
                              µ._f_toast_static('error', µ.LABEL.LB_AP_INTERNAL_ERROR_TIT, µ.LABEL.LB_AP_INTERNAL_ERROR_MSG);
                              return;
                              }




                        if (resp.code == 'invalid_app_data') {

                              $('.not_valid_msg').hide();
                              $('.not_valid').removeClass('not_valid');

                              for (var prop in resp.data) {
                                    var er = resp.data[prop].join('<br>');

                                    er = '<i class="bx bxs-error bx-xs"></i> ' + er;
                                    µ._f_error_feedback(prop, er);
                                    }
                              }

                        if (_cb_error) _cb_error( jqXHR, textStatus, errorThrown );


                        }

                  }; // r

            if (_data) r['data'] = _data;

            //µ._f_wait_on();
            $.ajax(r);

      }

      µ._f_error_feedback = function (f, err) {
      //-----------------------------------
            µ.log('ERROR Feedback <' + f + '>' + err);
            var el = $('#' + f);

            el.addClass('not_valid').addClass('is-invalid');

            var fbk = el.parent().find('.not_valid_msg');

            if (fbk.length) fbk.html(err).show();
            else el.parent().append('<div class="not_valid_msg mb-1">' + err + '.</div >');

      }


      µ._f_clear_feedback = function () {
      //-----------------------------------

            // --- clear data validation errors
            $('.not_valid_msg').hide();
            $('.not_valid').removeClass('not_valid').removeClass('is-invalid');
            // --- // validation clear

      }
      //----------------------------------------------------------------












      µ._f_app_init = function(options){
      //.................................

            if (options) {
                  for (var o in options) {
                        µ[o] = options[o];
                        }
                  }

            // Bootstrap Page JS
            $(document).ready(function () {

                  µ.ToastAuto       = bootstrap.Toast.getOrCreateInstance(document.getElementById('toastAuto'), {});
                  µ.ToastStatic     = bootstrap.Toast.getOrCreateInstance( document.getElementById('toastStatic'), {autohide:false} );


                        try {
                              if (typeof fcbk_page_ready === 'function') {

                                    $('a[data-bs-toggle="tab"]').on('shown.bs.tab', function (e) {
                                          var newtab = e.target.hash.replace('#',''); // newly activated tab
                                          var oldtab = e.relatedTarget; // previous active tab
                                          µ.log("<<<TAB>>> " + newtab  );

                                          var ftab = eval('fsection_load_' + newtab);
                                          
                                          try{ if(typeof ftab === 'function'){ ftab(); } } catch(errtab){ console.log(errtab); }


                                          });                                         

                                    µ.log('>>> Page callback >>> fcbk_page_ready');
                                    fcbk_page_ready();
                                    }
                              } catch (error) {
                                    console.log(error);
                               }
                        
                        });
      }// _f_app_init











      //-----------------------------------------------------------------------
      // Form Management
      /* FORM = {
            prefix : 'org_', 
            modal : 'md-org',
            data:{
                  id: 'id',
                  props: []
                  },
            get: {
                  method: 'GET',
                  api : '/master/orgentity',
                  disable: array | function
                  }
            create: {
                  method: 'POST',
                  api : '/master/orgentity',
                  disable: array | function
                  }
            update: {
                  method: 'POST',
                  api : '/master/orgentity',
                  disable: array | function
                  }
            }
      */
      //-----------------------------------------------------------------------



      µ._f_form_set = function (data, props, prefix, to_disable) {
      //........................................................

            for (var i = 0; i < props.length; i++) {
                  var prop = props[i];
                  var disable = 0;
                  if( to_disable && to_disable[prop]) disable = to_disable[prop];
                  $('#' + prefix + prop)
                        .val(data[prop])
                        .prop('disabled', (disable ? true : false))
                        ;

                  var div = $('#'+prefix + prop).parent();
                  if (disable == _XHIDE) div.hide();
                  else div.show();

                  }            

      }



      µ._f_form_get = function (props, prefix) {
      //........................................................
            
            var d = {};
            for (var i = 0; i < props.length; i++) {
                  var prop = props[i];
                  var el = $('#' + prefix + prop); if (el && el.length) el = el[0];
                  if (el && !$(el).prop('disabled')) {
                        d[prop] = $('#' + prefix + prop).val();
                        }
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











      µ._f_date_ux = function(d){
      //.............................
            var _d = dayjs(d).locale(µ._lang);
            var res = _d.format('D MMM YY');
            if('en' == µ._lang) res = _d.format('MMM D YYYY');
            return res;      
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
      f_toast_auto:     function (typ, tit, msg)      { this._f_toast_auto(typ, tit, msg); },
      f_toast_static:   function (typ, tit, msg)      { this._f_toast_static(typ, tit, msg); },

      f_swal: function (type, title, text, cbk) { this._f_swal(type, title, text, cbk); },
      f_swco: function (title, text, cbk) { this._f_swco(title, text, cbk); },
      f_swatoast: function (_type, _title, _text, _confirm, _cbk) { this._f_swalert (_type, _title, _text, _confirm, _cbk); },
      f_xtoast: function (type, title, text, cbk) { this._f_xtoast(type, title, text, cbk); },
 
      fajax_get:        function (uri, d, f_ok, f_err) { return this._fajax_get(uri, d, f_ok, f_err); },
      fajax_post:       function (uri, d, f_ok, f_err) { return this._fajax_post(uri, d, f_ok, f_err); },
      fajax_dt:         function (uri, d, f_ok, f_err) { return this._fajax_dt(uri, d, f_ok, f_err); },

      // labels
      flb_add: function (lblist) { this._flb_add(lblist); },
      flb_get: function (klb) { return this._flb_get(klb); },

     // DT
      fdt_row_data: function (dt, el) { return this._fdt_row_data(dt,el); },
      f_form_set: function (d, props, prefix, disable){ this._f_form_set(d, props, prefix, disable); },
      f_form_get: function (props, prefix){ return this._f_form_get(props, prefix); },
      //xxxxxxxxxxxxxxxxxxxxxx END  xxxxxxxxxxxxxxxxxxxx
      ___end___ : function(){ return; }
}
      

/*########################################################################################################
Next : 
- session expire detect in all request
- JS page navigation to avoid reload of local sub pages
- check session expire?
*/
