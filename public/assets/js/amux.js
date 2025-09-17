

/*
**************************************
***** AM-JS - AhmedM
***** Jan 2024
**************************************
*/



//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
function AMUX ( lang ){
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
//::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

            var µ = this;


            // ===== configuration
            µ.engine = '';
            µ._api_BASE = '../api/ua/';
            µ._web_BASE = '';

                  // ===== Global Model 
            µ.DATA = {};       // dom cache
            µ.DOM = {};       // dom cache
            µ.LABEL = {};     // labels translation
            µ.META = {};      // meta data manager: store / retrieve
            µ._DT_ = {};      // datatable manager
            µ._FC_ = {};      // fullcalendat manager

            µ._FuncDef_ = {};      // function pointer by str


            µ._FILTER_ = {};



            µ._lang        = (lang ? lang : 'en');

            µ._biz_id         = 0;
            µ._biz_name       = '';
            µ._biz_logo       = ''; 

            µ._date_format = '';
            µ._full_app_url = '';
            µ._uba_path = '';
            µ._uba_root = '';




      µ._f_filter_set = function (scope, k, v) {
      //..........................................

            if (!µ._FILTER_[scope]) µ._FILTER_[scope] = {};
            µ._FILTER_[scope][k] = v;
            }


      µ._f_filter_get = function (scope, k) {
      //..........................................
            var res = '';
            if (!µ._FILTER_[scope]) return  '?' + scope + '?.' + k;
            //if (!µ._FILTER_[scope][k]) return scope + '.?' + k + '?';
            return µ._FILTER_[scope][k];
            }


      µ._f_mnt_format = function(m) {
            //----------------------
            if (!m) return m;
            var res = '', x = m + '', w = [];
            var d = x.split('.'), X = d[0];
            for (var i = X.length; i > 0; i--) {
                  if (i < X.length - 1 && (0 == ((X.length - i) % 3)))
                        w.push(' ');

                  w.push(X[i - 1]);
                  }

            for (var i = w.length; i > 0; i--) {
                  res += w[i - 1];
                  }

            if (d.length > 1)
                  res += '.' + d[1];

            return res;
      }

      µ._f_app_init = function(options){
      //.................................
            if (options) {
                  for (var o in options) {
                        µ[o] = options[o];
                        }
                  }

            // Labels + auto-load resources
            $(document).ready(function () {


                        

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






      //----------------------------------------------------------------
      // Labels Management
      //----------------------------------------------------------------

            µ._flb_add = function( lblist ){
            // . . . . . . . . . . . . . . . . . . . . 
                  for(var lk in lblist){ var lb = lblist[lk];
                        µ.LABEL[lk] = lb;
                        }
                  }

            µ._flb_get = function( klb){
            // . . . . . . . . . . . . . . . . . . . . 

                  if(klb && µ.LABEL[klb]){  return  µ.LABEL[klb];  };
                  return '?Label ' + klb + '';
                  }

            µ._flb_init = function(fcb){
            // . . . . . . . . . . . . . . . . . . . . 

                  var lb_data = {'lb' : JSON.stringify(µ.LABEL) };

                  µ._api_call('POST',  'label', '', lb_data, '', function (resp){
                              var lblist = resp.response;
                              for(var klb in lblist){
                                    µ.LABEL[klb] = lblist[klb];
                                    }
                              if(fcb) fcb();
                        });
                  }
      //-----------------------------------------------------------------


      //-----------------------------------------
      // META DATA MANAGER:  load by resource / fields + give access
      // . add meta array by type
      // . get object of meta entity by type & id
      // . get value  of meta entity by type, id, and property
      //-----------------------------------------


      µ._fmt_add = function(meta, list, idkey) {
      // . . . . . . . . . . . . . . . . . . . 

                  var kid = (idkey ? idkey : 'id');
                  if( !µ.META[meta] ) µ.META[meta] = { data:list, idkey:kid, idmap:{}};

                  for (var i=0; i<list.length;i++) { var om = list[i];
                        µ.META[meta].idmap[ om[kid] ] = i;
                        }
            }


      µ._fmt_obj = function(meta, id) {
      // . . . . . . . . . . . . . . . . . . . 

            var kx = µ.META[meta].idmap[id];
            if (!kx && kx!=0) { µ.log('### Meta error: No map id <' + id + '> in meta <' + meta + '>'); return null; }
            var kv = µ.META[meta].data[kx];
            if (!kv) { µ.log('### Meta error: No index <' + kx + '> in meta <' + meta + '>'); return null; }

            return kv;
            }


      µ._fmt_prop = function(meta, id, prop) {
      // . . . . . . . . . . . . . . . . . . . 

            var om = µ._fmt_obj(meta, id);
            if(!om) return null;

            var pv = om[prop];
            if (!pv) { µ.log('### Meta error: No property <' + prop + '> in meta <' + meta + '@' + id +'>'); return null; }

            return pv;
            }
      //-----------------------------------------





      //........................
      µ.$ = function(e){ if(!µ.DOM[e]) µ.DOM[e] = $(e);  return µ.DOM[e];}
      µ.log = function(s){ console.log('::::: ' + s);}

      // Add header to ajax for the CSRF check
      $.ajaxSetup({headers: { 'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content') },});

      

      //---------------------------------
      hasEventListeners = !!window.addEventListener,
      document = window.document,
        
      //---------------------------------------------------------
      µ._addEvent       = function(el, e, callback, capture){ if (hasEventListeners) { el.addEventListener(e, callback, !!capture);} else { el.attachEvent('on' + e, callback); }},  
      µ._removeEvent    = function(el, e, callback, capture){ if (hasEventListeners) {el.removeEventListener(e, callback, !!capture);}  else {el.detachEvent('on' + e, callback);} },
      µ._trim           = function(str){ return str.trim ? str.trim() : str.replace(/^\s+|\s+$/g,''); },
      µ._hasClass       = function(el, cn){ return (' ' + el.className + ' ').indexOf(' ' + cn + ' ') !== -1;},
      µ._addClass       = function(el, cn){ if (!hasClass(el, cn)) {el.className = (el.className === '') ? cn : el.className + ' ' + cn;}},
      µ._removeClass    = function(el, cn){el.className = trim((' ' + el.className + ' ').replace(' ' + cn + ' ', ' '));},        
      //---------------------------------------------------------

      //.......................... 
      µ._alert = function(title, message){alert('::::: ' + title + " :::::\n" + message);};
      //.......................... 
      µ._$ = function( elid ){                        return document.getElementById(elid);};
      µ._set_el_html = function( elid, html){         var _e = µ._$( elid );  if( _e ) _e.innerHTML = html;       else console.log('### Error XUA _set_el_html: HTML Element <' + elid + '> is NULL' ); };
      µ._set_el_value = function(elid, value){        var _e = µ._$( elid );  if( _e ) _e.value = value;          else console.log('### Error XUA _set_el_value: HTML Element <' + elid + '> is NULL'); };
      //.......................... 
      µ._f_nav_pg = function(u){  µ.f_swco('Open page?', u, function(){ window.location.href = u;}); }





      //---------------------------------------------------------
      // Alert Management
      //----------------------------------------------------------------
      µ.SWAL_COLORS = {
            success: {  color: '#155724',       background: '#d4edda',  border: '#c3e6cb'},
            info: {     color: '#0c5460',       background: '#d1ecf1',  border: '#bee5eb'},
            warning: {  color: '#856404',       background: '#fff3cd',  border: '#ffeeba'},
            error: {    color: '#721c24',       background: '#f8d7da',  border: '#f5c6cb'},
            };
            
      µ._f_swal = function (_type, _title, _text, _cbk) {   µ._f_swalert(_type, _title, _text, false, _cbk); }
      µ._f_swco = function ( _title, _text, _cbk) {         µ._f_swalert('question', _title, _text, true, _cbk);}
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
                  
                        if(_cbk) {
                              console.log('::::: Fire SWAL cbk');
                              _cbk();
                              }

                        if (_confirm && result.isConfirmed) {//Swal.fire('Saved!', '', 'success')
                              } 
                  
                        });
            }
      //----------------------------------------------------------------




      //----------------------------------------------------------------
      // UX Nofification Management
      //----------------------------------------------------------------

      µ._f_notify = function (n_type, n_title, n_msg) {
            //.......................... 

            n_style = 'info';
            switch (n_type) {
                  case 'error': n_style = 'error'; break;
                  case 'warning': n_style = 'warning'; break;
                  case 'success': n_style = 'success'; break;
                  case 'info': n_style = 'info'; break;
            }

            // swal({
            //   title: n_title,
            //   text: n_msg,
            //   icon: n_style
            // });

            Swal.fire({
                  title: n_title,
                  text: n_msg,
                  icon: n_style
            });

      };

      µ._f_pnotify = function (n_type, n_title, n_msg, n_delay) {
      // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

            //PNotify.prototype.options.styling = "bootstrap3";

            n_style = 'info';
            switch (n_type) {
                  case 'error': n_style = 'danger'; break;
                  case 'warning': n_style = 'warning'; break;
                  case 'success': n_style = 'success'; break;
                  case 'info': n_style = 'info'; break;
                  }

            var opts = {
                  type: n_type,
                  title: n_title,
                  text: n_msg,
                  addclass: "notification-" + n_style + " stack-bar-bottom",
                  //cornerclass: "",
                  width: "80%",
                  stack: µ.stack_bar_bottom
                  };
            
            if (n_delay) opts['delay'] = n_delay;

            new PNotify(opts);
            };
      //----------------------------------------------------------------






      //----------------------------------------------------------------
      // Wait Panel Management
      //----------------------------------------------------------------
            µ.vWaitLoad = {};
            µ._f_wait_on = function (eid) {             return;            
            // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

                  var _tpl_ = '<span class="isloading-wrapper %wrapper%"><div class="pin"><div class="pulse"></div></div></span>'; //<span class="isloading-wrapper %wrapper%"><h4>%text%<br><center><i class="fa fa-cog fa-2x fa-spin"></i></center></h4></span>';

                  if (eid) {
                        if (µ.vWaitLoad[eid]) return;
                        µ.vWaitLoad[eid] = 'YES';
                        $('#' + eid).isLoading({
                              'tpl': _tpl_, 
                              text: "Loading ... ",
                              position: "overlay"
                              });


                  }

                  else {
                        if (µ.vWaitLoad['DOCUMENT']) return;
                        µ.vWaitLoad['DOCUMENT'] = 'YES';
                        $.isLoading({
                              'tpl': _tpl_, 
                              text: "Loading ... "
                              });
                        }

                  }
            
            
            µ._f_wait_off = function (eid) {            return;
            // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

                  if (µ.vWaitLoad['DOCUMENT']) {//$(document).trigger('loading-overlay:hide');
                        $.isLoading("hide");
                        delete µ.vWaitLoad['DOCUMENT'];
                  }
                  else if (eid) {
                        if (µ.vWaitLoad[eid]) {//$('#'+eid).trigger('loading-overlay:hide');
                              $('#' + eid).isLoading("hide");
                              delete µ.vWaitLoad[eid];
                        }
                  }

            }
      //----------------------------------------------------------------







      //-----------------------------------------------------------------------
      // api mANAGEMENT
      //-----------------------------------------------------------------------
      

      µ._api_get         = function (r, id, fltr, cb) { µ._api_call('GET',         r,    id,      fltr,         '',           cb); }
      µ._api_post        = function (r, data, cb)     { µ._api_call('POST',        r,    '',      data,         '',           function(resp){ /* µ._f_notify('success', r + ' Created', 'Created resource: #' + resp.id, 500); */if(cb)cb(resp);}); }
      µ._api_patch       = function (r, id, data, cb) { µ._api_call('POST',        r,    id,      data,         '_PATCH_',    function(resp){ /* µ._f_notify('success', r + ' Updated', 'Updated resource: #' + id, 500); */if(cb)cb(resp);}); }
      µ._api_put         = function (r, id, data, cb) { µ._api_call('POST',        r,    id,      data,         '_PUT_',      function(resp){ /* µ._f_notify('success', r + ' Updated', 'Updated resource: #' + id, 500); */if(cb)cb(resp);}); }
      µ._api_delete      = function (r, id, cb)       { µ._api_call('DELETE',      r,    id,      '',           '',           function(resp){ /* µ._f_notify('warning', r + ' Deleted', 'Delete resource: #' + id, 1500); */if(cb)cb(resp);}); }
      µ._api_list        = function (r, fltr, cb)     { return µ._api_call('GET',  r,    '',      fltr,         '',           cb); }
      µ._api_dt          = function (r, data, cb)     { return µ._api_call('POST', r,    '',      data,         '_XDT_',      cb); }
      µ._api_fc          = function (r, data, cb)     { µ._api_call('POST',        r,    '',      data,         '_XFC_',      cb); }

      µ._api_call = function( _method, _apires, _id, _data, _verb, _cbk ){ 
      // . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

            var api_res = _apires.toLowerCase();

            var api_uri = µ._api_BASE + api_res;
            if (_id) api_uri += ('/' + _id);

            var data = _data;
            if(data && _verb) data[_verb] = 1;

            console.info('<<<API>>> ' + '[' + _method + (_verb ? ('/'+_verb) : '') +'] ['+api_res+'] '      
                        + (_id ? ('['+_id+']') : '')
                        + ( data ? ( ' #'+JSON.stringify(data)+'#') : '' )
                        );
            var r = {
                  url:        api_uri,
                  method:     _method,
                  data:       data,

                  success:    function (resp) {



                                    µ._f_wait_off();
                                    if (_cbk) _cbk(resp)
                                    },   

                  error:      function ( /* jqXHR */ jqXHR, /* String */ textStatus, /* String */ errorThrown ){
                                    
                                    var resp = jqXHR.responseJSON;
                        
                                    µ._f_wait_off();
                                    var err = 'Error ' + _method+'/'+_verb;
                                    switch (_method) {
                                          case 'GET':       err = 'Read failed';break;
                                          case 'DELETE':    err = 'Delete failed';break;
                                          case 'POST':      
                                                      switch (_verb) {
                                                            case '_PUT_':     err = 'Update failed'; break;
                                                            case '_PATCH_':   err = 'Update failed'; break;
                                                            case '_XDT_':     err = 'Table list failed'; break;
                                                            case '_XFC_':     err = 'Calendar failed'; break;

                                                            default:          err = 'Create failed';break;
                                                      }                  
                                                      break;

                                    }

                        //µ._f_pnotify('error', 'Error ' + api_res + ' #' + _id, jqXHR.responseJSON.message, 1500);

                        //µ._f_swal('error', err, jqXHR.responseJSON.message + "\n<br>" + '['+jqXHR.responseJSON.code+']');
                        µ._fnotify('error', resp.message + "\n<br>" + '[' + jqXHR.responseJSON.code + ']');
                        console.log('///API ERROR/// '+jqXHR.responseJSON.message+' (' + textStatus + ')(' + errorThrown + ')' );

                        if (resp.code == 'invalid_app_data'){


                              $('.not_valid_msg').hide();
                              $('.not_valid').removeClass('not_valid');
                              
                              for(var prop in resp.data){
                                    var er = resp.data[prop].join('<br>');

                                    er = '<i class="bx bxs-error bx-xs"></i> '  + er;

                                    µ._f_error_feedback (prop, er);
                                    }

                              }

                        }
                         
                  };
            
            if(data) r['data'] = data;
            
            µ._f_wait_on();
            $.ajax(r);

            }

      µ._f_error_feedback = function(f, err){
      //-----------------------------------
            µ.log('ERROR Feedback <' + f + '>' + err);
            var el = $('#'+f);

            el.addClass('not_valid').addClass('is-invalid');

            var fbk = el.parent().find('.not_valid_msg');

            if(fbk.length) fbk.html( err ).show();
            else el.parent().append('<div class="not_valid_msg mb-1">' + err + '.</div >');

      }


      µ._f_clear_feedback = function(){
      //-----------------------------------
            // --- clear data validation errors
            $('.not_valid_msg').hide();
            $('.not_valid').removeClass('not_valid').removeClass('is-invalid');
            // --- // validation clear
      
      }
      //----------------------------------------------------------------













      //----------------------------------------------------------------
      // Image Pick Management
      //----------------------------------------------------------------

      µ._f_imagepicker_load = function(options){
      // . . . . . . . . . . . . . . . . . . . . . . . 
            µ.IMG_PICKER.jCrop = $('.picture-container').imgPicker({
                  url: amux._api_BASE,
                  messages: options.messages,
                  aspectRatio: options.aspectRatio, // Olivier : 36/24
                  setSelect : 0, //[ 5, 5, 340, 200 ], //true,

                  //setSelect : [crop.left, crop.top, crop.left + crop.width, crop.top + crop.height],
                  //minSize: [400, 300],
                  //boxWidth: 800,   //Maximum width you want for your bigger images
                  //boxHeight: 600,  //Maximum Height for your bigger images

                  cropSuccess: function (img) {

                        console.log(">>>>> cropSuccess");
                        $('#amux-modal-picture').modal('hide');
                        
                        if(µ.IMG_PICKER.cropSuccess_cbk){
                              µ.IMG_PICKER.cropSuccess_cbk( img );
                              }
                        }
			});

            console.log(">>>>> cropInit");
      }


      µ._f_imagepicker_start = function(_id, _res, _data, _cbk){
      // . . . . . . . . . . . . . . . . . . . . . . . 

            µ.IMG_PICKER.jCrop.options.url = '/adm/service/imagepicker/?res=' + _res + '&id=' + _id + '&extra_id=' + _data;
            if (_cbk) µ.IMG_PICKER.cropSuccess_cbk = _cbk;
            $('#amux-modal-picture').modal('show');
            }

      //----------------------------------------------------------------

















      µ._f_date_ux = function(d){
      //.............................
            var _d = dayjs(d).locale(µ._lang);
            var res = _d.format('D MMM YY');
            if('en' == µ._lang) res = _d.format('MMM D YYYY');
            return res;      
            }


      µ._f_dt_ui_update = function(_date, _user) {
      //........................................
            return '\
                  <div style="font-size:8pt;">\
                        ' + (_date ? '<span class="text-muted">'+ µ._f_date_ux(_date)+'</span>' : '') + '\
                        ' + (_user ? '<br><p class="text-info"><i class="far fa-user"></i> '+_user+'</p>' : '') + '\
                  </div>\
            ';
            }


      µ._f_dt_ui_image = function(img, h) {
            //........................................
            return '<img src="'+img+'" class="img" width="'+( h ? h : 90)+'"/>';
      }


      µ._f_dt_ui_state = function(s) {
      //........................................
            var res = '<i class="bx bxs-toggle-right bx-sm text-success"></i>';
            if (parseInt(s) == 0)
                  res = '<i class="bx bx-toggle-left bx-sm text-danger"></i>';
            return res;
      }





      µ._f_dt_ui_rowact_edit = function (ac_txt) {
            //........................................
            return ' <a class=\"btn btn-sm btn-outline-primary\" href=\"#!\" onclick=\"amux.f_dt_act_edit(this);\"><i class=\"fas fa-edit\"></i></a>';
      }
      µ._f_dt_ui_rowact_edit_url = function (ac_txt, url) {
            //........................................
            return ' <a class=\"btn btn-xs btn-outline-primary\" href=\"#!\" onclick=\"amux.f_dt_act_edit_url(this,\'' + url + '\');"><i class=\"fas fa-edit\"></i></a>';
      }
      µ._f_dt_ui_rowact_delete = function (ac_txt) {
            //........................................
            return ' <a class=\"btn btn-xs btn-outline-danger\" href=\"#!\" onclick=\"amux.f_dt_act_delete(this);\"><i class=\"fas fa-trash\"></i></a>';
      }
      µ._f_dt_ui_rowact_translate = function (ac_txt) {
            //........................................
            return ' <a class=\"btn btn-xs btn-outline-info\" href=\"#!\" onclick=\"amux.f_dt_act_translate(this);\"><i class=\"fas fa-globe\"></i></a>';
      }
      µ._f_dt_ui_rowact_copy = function (ac_txt) {
            //........................................
            return ' <a class=\"btn btn-xs btn-outline-secondary\" href=\"#!\" onclick=\"amux.f_dt_act_copy(this);\"><i class=\"fas fa-clone\"></i></a>';
      }
      µ._f_dt_ui_rowact_preview = function (ac_txt) {
            //........................................
            return ' <a class=\"btn btn-xs btn-outline-warning\" href=\"#!\" onclick=\"amux.f_dt_act_preview(this);\"><i class=\"fas fa-tv\"></i></a>';
      }

//***************************************************************************************************************
      µ._fdata = function(k,v) {
      //........................................
            var r = '';
            if(v){
                  µ.DATA[k] = v;    
                  }
            else {
                  r = µ.DATA[k];
                  }
      return r;
      }


      µ.getRandomLower = function() {
            return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
            }
      µ.getRandomNumber= function() {
            return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
            }
      µ.getRandomSymbol= function() {
            const symbols = "!@#$%&*(){}[]=<>/."; //"!@#$%^&*(){}[]=<>/,.";
            return symbols[Math.floor(Math.random() * symbols.length)];
            }

      µ.generatePassword= function( number/* flag */, symbol/* flag */, length) {
            let generatedPassword = "";
            let variationsCount = [number, symbol].length;
            for (let i = 0; i < length; i += variationsCount) {
                  if (number) {
                        generatedPassword += µ.getRandomNumber();
                       }
                  if (symbol) {
                        generatedPassword += µ.getRandomSymbol();
                        }
                  generatedPassword += µ.getRandomLower();
                  }
            const finalPassword = generatedPassword.slice(0, length);
            return finalPassword;
            }

      µ._fnotify = function(typ, msg){
      //...............................
            Swal.fire({
                  position: 'bottom',
                  width: '80%',
                  icon: typ,
                  title: msg,
                  showConfirmButton: false,
                  timer: 1111
            });


            }

}; // ¤¤¤¤¤¤¤¤¤¤¤¤¤ Enf of Class ¤¤¤¤¤¤¤¤¤¤¤¤


/***************************************
 * .....................................
 * Public Interface 
 * .....................................
 ***************************************
 */
AMUX.prototype = {
      f_set_lang:              function (l)            { this._lang = l; },
      f_app_init:       function (options)      { this._f_app_init(options); },

      f_swal:                 function ( type, title, text, cbk ) { this._f_swal(type, title, text, cbk); },
      f_swco:                 function ( title, text, cbk ) { this._f_swco( title, text, cbk); },
      fnotify: function (typ, msg) { this._fnotify(typ, msg); },

      f_wait_on:              function (e)            { this._f_wait_on(e); },
      f_wait_off:             function (e)            { this._f_wait_off(e); },


      f_date_ux: function (d) { return this._f_date_ux(d);},
      f_nav_pg:               function(u)             { this._f_nav_pg(u); },


      f_api_get:              function (r, id, fltr, cbk) {     return this._api_get(r, id, fltr, cbk);    },
      f_api_list:             function (r,d,cbk) {     return this._api_list(r, d, cbk);    },
      f_api_post:             function (r,d,cbk) {     this._api_post(r, d, cbk);    },
      f_api_put:              function (r,id,d,cbk) {     this._api_put(r, id, d, cbk);    },
      f_api_patch:            function (r,id,d,cbk) {     this._api_patch(r, id, d, cbk);    },
      f_api_delete:           function (r,id,cbk) {    this._api_delete(r, id, cbk);    },
      f_api_dt:               function (r,d,cbk) {     return this._api_dt(r, d, cbk);    },
      f_api_fc:               function (r,d,cbk) {     this._api_fc(r, d, cbk);    },

      f_notify:               function ( typ, tit, msg ) { this._f_notify(typ, tit, msg); },


      f_dt_ui_image:          function (i,w) { return this._f_dt_ui_image(i,w); },
      f_dt_ui_update:        function (d,u) { return this._f_dt_ui_update(d,u); },
      f_dt_ui_state: function (d) { return this._f_dt_ui_state(d); },

      f_data:              function (k,v)            { return this._f_data(k,v); },
      
      //---------------------------------------------------------------------
      f_meta_set: function (m, l, k) { this._fmt_add(m, l, k); },
      f_meta_get: function (m, k) { return this._fmt_obj(m, k); },

      f_labels_add: function (lblist) { this._flb_add(lblist); },
      f_labels_get: function (klb) { return this._flb_get(klb); },

      f_filter_set: function (s, k, v) { this._f_filter_set(s, k, v); },
      f_filter_get: function (s, k) { return this._f_filter_get(s, k); },

      f_state_set: function (s, k, v) { this._f_filter_set(s, k, v); },
      f_state_get: function (s, k) { return this._f_filter_get(s, k); },

      f_mnt_format: function (m) { return this._f_mnt_format(m); },
      f_pwd_gen: function (n,s,l) { return this.generatePassword(n,s,l) },

      f_clear_feedback: function () { this._f_clear_feedback(); },
      //xxxxxxxxxxxxxxxxxxxxxx END  xxxxxxxxxxxxxxxxxxxx
      xxxxx : function(){ return; }
}
      

/*########################################################################################################
Next : 
- session expire detect in all request
- JS page navigation to avoid reload of local sub pages
- check session expire?

 */

var amux = new AMUX();

amux.f_app_init();
