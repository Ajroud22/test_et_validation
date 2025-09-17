

/*
 ################################################################################
 ###  NecxPay - Stripe Pay SCA                                                ###
 ###  Copyright NecxTec 2022                                                  ### 
 ################################################################################
*/



//:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
function NecxPay( _root_url, is_live, pay_lang, pay_currency, pay_country, pay_labels) {
//:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

            var µ               = this;

            µ.LB_PAY_CONFIRM_TITLE = 'Paiement confirmé';
            µ.LB_PAY_CONFIRM_TEXT = 'Votre paiement a été enregistré avec succes. Merci d\'avoir utilisé notre service.';

            µ._is_live = is_live;

            µ._api_path = '/' ;
            µ._api_path = _root_url + '/' ;

            µ._API_PAY = 'api/pay/';

            // init by constructor
            µ._lang             = pay_lang;
            µ._currency         = pay_currency;
            µ._country          = pay_country;

            µ._pay_amount = 0;
            
            µ._card_token = '';
            µ._pay_token = '';
            µ._pay_pubkey = '';


            µ._payment_method_id = '';
            µ._payment_intent_id = '';
            µ._payment_card_brand = '';


            µ._pay_id = '';
            µ._pay_origin = 'Customer';

            µ._data = {};

            µ._cbk_after_pay = null;
            µ._cbk_before_pay = null;


            if (pay_labels)
                  µ._labels = pay_labels;


            µ._pay_holder_widget      = '';

            µ.CCTEST = {
                  };   
                  

            µ._client_name    = '';
            µ._client_email   = '';
            µ._client_address = '';
            µ._client_city   = '';
            µ._client_phone   = '';


            µ._amex_exlude = {
                  'AFN' : '*','AOA' : '*','ARS' : '*','BOB' : '*','BRL' : '*','CLP' : '*','COP' : '*','CRC' : '*',
                  'CVE' : '*','CZK' : '*','DJF' : '*','FKP' : '*','GNF' : '*','GTQ' : '*','HNL' : '*','HUF' : '*',
                  'INR' : '*','LAK' : '*','MUR' : '*','NIO' : '*','PAB' : '*','PEN' : '*','PYG' : '*','SHP' : '*',
                  'SRD' : '*','UYU' : '*','XOF' : '*','XPF' : '*'
                  };


            //------------------
            µ._pay_success_cbk = null;
            µ._pay_error_cbk = null;


            //:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
            //:::::::::::::::::::::::::::::::::::::::::::::::::::::::::::

            hasEventListeners = !!window.addEventListener,
            document = window.document,
            sto = window.setTimeout,
        
            µ._addEvent = function(el, e, callback, capture){ if (hasEventListeners) {  el.addEventListener(e, callback, !!capture); }  else {el.attachEvent('on' + e, callback);} },
            // . . . . . . . . . . . . . . . . . . . . . . . . . .
        
            µ._removeEvent = function(el, e, callback, capture){ if (hasEventListeners) {el.removeEventListener(e, callback, !!capture);} else {el.detachEvent('on' + e, callback);}             },
            // . . . . . . . . . . . . . . . . . . . . . . . . . .
        
            µ._trim = function(str){ return str.trim ? str.trim() : str.replace(/^\s+|\s+$/g,'');},
            // . . . . . . . . . . . . . . . . . . . . . . . . . .
        
            µ._hasClass = function(el, cn){return (' ' + el.className + ' ').indexOf(' ' + cn + ' ') !== -1;},
            // . . . . . . . . . . . . . . . . . . . . . . . . . .

            µ._addClass = function(el, cn){ if (!hasClass(el, cn)) { el.className = (el.className === '') ? cn : el.className + ' ' + cn; } },
            // . . . . . . . . . . . . . . . . . . . . . . . . . .
        
            µ._removeClass = function(el, cn){ el.className = trim((' ' + el.className + ' ').replace(' ' + cn + ' ', ' ')); },
            // . . . . . . . . . . . . . . . . . . . . . . . . . .
        
            
            µ._alert = function(title, message){ alert('::::: ' + title + " :::::\n" + message); };
            //.......................... 



            µ._notify = function(n_type, n_title, n_msg){
            //.......................... 

                  n_style = 'info';
                  switch(n_type){
                        case 'error' : n_style = 'error'; break;
                        case 'warning' : n_style = 'warning'; break;
                        case 'success' : n_style = 'success'; break;
                        case 'info' : n_style = 'info'; break;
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

            µ.notify_success=  function(n_title, n_msg){
            //..............................................
                  µ._notify('success', n_title, n_msg);
                  }

            µ.notify_info=  function(n_title, n_msg){
            //..............................................      
                  µ._notify('info', n_title, n_msg);
                  }

            µ.notify_error=  function(n_title, n_msg){
            //..........................................
                  µ._notify('error', n_title, n_msg);
                  }

            µ.notify_warning=  function(n_title, n_msg){
            //..........................................
                  µ._notify('warning', n_title, n_msg);
                  }
                                    

            µ.Lg = function(m){
            //...........................
                  console.log(m);
                  }
            
            µ._DOM_ = {};
            µ._$ = function( elid ){
            //.......................... 
                  if( !µ._DOM_[elid] ) µ._DOM_[elid] = document.getElementById(elid);
                  return µ._DOM_[elid];
                };

            µ._set_el_html = function( elid, html){
            //.......................... 
                  //var _e = µ._$( elid );   _e.innerHTML = html;
                  $('#'+elid).html(html);
                };

            µ._set_el_value = function(elid, value){
            //.......................... 
                        var _e = µ._$( elid );   _e.value = value;                    
                        };

            µ._val = function(elid){
            //.......................... 
                        var _e = µ._$( elid );   
                        return _e ? _e.value : '-?-';                    
                        };
                                                    
            µ._f_wait_on = function(){             //µ._$('x-wait').innerHTML = '<div style="pisition:absolute;top:10px;left:10px;border:5px solid #888;color:#555;font-size:14pt;text-align:center">W o r k i n g  . . . </div>';
            //..............................
                  
                  return $('#win-wait').show();
                  var xfopath = '';
                  if (µ._front_type == 'CORE_BIZ') xfopath = '/' + µ._xfo_path;
                  
                  $.isLoading({ 
                        'tpl': '    <span class="isloading-wrapper %wrapper%">\
                                    <span class="isloading-text">%text%</span>\
                                    <span class="isloading-subtext">Please wait</span>\
                                         <img src="'+ xfopath +'/assets/img/ajax-loader.gif" width="60" height="60"> \
                                    </span>\
                                    ',      
                                    text: "P r o c e s s i n g  . . .",
                                    subtext: "Please wait"
                              });
                  }

            µ._f_wait_off = function(){            //µ._$('x-wait').innerHTML = '';
            //..............................
                  return $('#win-wait').hide();
                  $.isLoading('hide');
                  }


            µ._f_csrf = function(){
            //..............................
	
                              // Add header to ajax for the CSRF check
                              $.ajaxSetup({
                                    headers: {'X-CSRF-Token': $('meta[name="csrf-token"]').attr('content')}
                              });
                  }            

            //................................................................
            //................................................................
            //................................................................
            //................................................................
            //................................................................

                           
           
            /********************************************************************************
            **  : : : : : :      I m p l e m en t a t i o n  : : : : : : : : : : : : : : : : 
            */

           µ._f_parse_tpl = function( tpl, vars ){
            //....................................................
                  var res = tpl;

                  var svar, sval;
                  for(var v in vars ){
                        svar = v;
                        sval = vars[v];

                        res = res.replace (new RegExp(svar, 'g'), sval);
                        }
            
            return res;

            }


            µ._f_base_request = function(  ){
            //....................................................                   

                        
                  return {
                  lang              : µ._lang,
                  is_live           : µ._is_live,
                  country           : µ._country,
                  pay_currency      : µ._currency,
                  pay_origin        : µ._pay_origin

                  };//r;
                  }


            µ._f_ajax = function( req_url, req_data, req_method, req_cbk, disable_builtin_err ){
            //....................................................-----------------------------------------...................................................
                        var f_delay = 10; // 10
                        µ._f_wait_on();

                        setTimeout(µ._f_ajax_real, f_delay, req_url, req_data, req_method, req_cbk, disable_builtin_err);
                        };
    
            µ._f_ajax_real = function( req_url, req_data, req_method, req_cbk , disable_builtin_err){
            //....................................................-----------------------------------------...................................................

                        var f_ajax_success = function( resp ) { 
                                                console.log(resp);

                                                      µ._f_wait_off();
                                                      if( disable_builtin_err != true ){
                                                            if(resp.success==false){
                                                                  var msg = typeof resp.message == 'string' ? resp.message : (resp.message.message ? resp.message.message : 'Error ?');
                                                                  var err_code = resp.err_code || resp.message.err_code;

                                                                  µ.notify_error(/*'Pay Error '*/
                                                                                    µ._labels.NTF_TIT_PAY_ERR, ('['+err_code+'] '+msg) 
                                                                                    );
                                                                  return;
                                                                  }
                                                            }
                                                            
                                                      req_cbk(resp);

                                                      };
                        var f_ajax_error = function(xhr, status, error) {
                                                      µ._f_wait_off();
                                                      µ.notify_error(µ._labels.NTF_TIT_CART_ERR, xhr.responseText);
                                                      };

                        // : : : : :  P O S T  : : : : : 
                        if(req_method.toUpperCase() == 'POST') {
                                    var post_data = $.param(req_data); //JSON.stringify( req_data, null, '&' );
                                    $.ajax( {
                                                url:        req_url,
                                                type:       'get', //'post', //req_method.toLowerCase(), 
                                                cache:      false,
                                                async:      false,
                                                //dataType:   'json',
                                                data:       $.param(req_data), //post_data,
                                                
                                                success:    f_ajax_success,
                                                error:      f_ajax_error 
                                                }
                                          );
                                   
                                    
                                    }
                        // : : : : :  G E T  : : : : : 
                        else { // get
                                    $.ajax( {
                                                url:        req_url,
                                                type:       'GET', //req_method.toLowerCase(), 
                                                cache:      false,
                                                data:       req_data,
                                                
                                                success:    f_ajax_success,
                                                error:      f_ajax_error 
                                                }
                                     ); 
                              }                                  
            };


      /*********************************
      ** View Payment with OrderPay Data
      */
      µ._f_view_payment = function ( data ) {
            //....................................................


            µ.Lg('::::: Event View Payment = ');


            $('#ref_total_tax').text( data.ref_total_tax + ' ' + data.ref_currency);
            $('#ref_total_all').text( data.ref_total_pay + ' ' + data.ref_currency );
            $('#cur_total_pay').text(data.pay_total_pay + ' ' + data.pay_currency );


      }

            /*********************************
            ** Init Payment Order
            */
            µ._f_init_payment = function( _pay_id, _country, _currency ){
            //....................................................
                  
                  µ._pay_id         = _pay_id;
                  µ._country        = _country;
                  µ._currency       = _currency;


                  µ.Lg('::::: Event Init Pay Order = ' + _pay_id + ', ' + _currency  );

                        var rdata = µ._f_base_request( );


                        rdata.action = 'initPayOrder';

              // init pay request
              µ._f_wait_on();//fjsIsLoadON();
              $.ajax({
                        url: (µ._api_path + µ._API_PAY), // 'ajax/necxpay/',
                        type: 'GET',
                        data: {//                  data: fjxRData( 'initOrder' ), 
                              action            : 'payOrderInit',
                              is_live           : µ._is_live,
                              pay_id            : µ._pay_id,
                              pay_currency      : µ.pay_currency,
                              country           : µ._country
                              },

                        success: function( wkOrder ) { µ._f_wait_off();//fjsIsLoadOFF();
                              if(wkOrder.success==false){
                                    alert(wkOrder.message);
                                    return;
                                    }
                              
                              µ._f_view_payment/*fjsInitPayUI*/( wkOrder.message );

                              }
                  });


                  }




            /*********************************
            ** Set Pay Currency
            */
            µ._f_set_pay_currency = function( pay_currency ){
            //....................................................
                  
                  µ._currency      = pay_currency;
                  µ.Lg('::::: Event Set Pay Currency = ' +  pay_currency  );


                    // init pay request
                    µ._f_wait_on();//fjsIsLoadON();
                    $.ajax({
                              url: (µ._api_path + µ._API_PAY), //'/ajax/necxpay/',
                              type: 'GET',
                              data: {//                  data: fjxRData( 'initOrder' ), 
                                    action            : 'payCurrencySet',
                                    is_live           : µ._is_live,
                                    pay_id            : µ._pay_id,
                                    currency          : µ._currency,
                                    amount            : µ._pay_amount,
                                    country           : µ._country
                                    },

                              success: function( wkOrder ) { µ._f_wait_off();//fjsIsLoadOFF();
                                    if(wkOrder.success==false){
                                          alert(wkOrder.message);
                                          return;
                                          }
                                    
                                    µ._f_view_payment/*fjsInitPayUI*/( wkOrder.message );

                                    }
                        });


                  }



            /*********************************
            ** Set Pay Amount
            */
            µ._f_set_pay_amount = function( pay_amount ){
            //....................................................
                  
                  µ._pay_amount      = pay_amount;
                  µ.Lg('::::: Event Set Pay Amount = ' +  pay_amount  );


                    // init pay request
                    µ._f_wait_on();//fjsIsLoadON();
                    $.ajax({
                              url: (µ._api_path + µ._API_PAY), //'/ajax/necxpay/',
                              type: 'GET',
                              data: {//                  data: fjxRData( 'initOrder' ), 
                                    action            : 'payAmountSet',
                                    is_live           : µ._is_live,
                                    pay_id            : µ._pay_id,
                                    currency          : µ._currency,
                                    country           : µ._country,
                                    amount            : µ._pay_amount
                                    },

                              success: function( wkOrder ) { µ._f_wait_off();//fjsIsLoadOFF();
                                    if(wkOrder.success==false){
                                          alert(wkOrder.message);
                                          return;
                                          }
                                    
                                    µ._f_view_payment/*fjsInitPayUI*/( wkOrder.message );

                                    }
                        });


                  }

 


            /*********************************
            ** Set Pay Country
            */
            µ._f_set_pay_country = function( pay_country ){
            //....................................................
                  
                  µ._country      = pay_country;
                  µ.Lg('::::: Event Set Pay Country = ' +  pay_country  );


                    // init pay request
                    µ._f_wait_on();//fjsIsLoadON();
                    $.ajax({
                              url: (µ._api_path + µ._API_PAY), //'/ajax/necxpay/',
                              type: 'GET',
                              data: {//                  data: fjxRData( 'initOrder' ), 
                                    action            : 'payCountrySet',
                                    is_live           : µ._is_live,
                                    pay_id            : µ._pay_id,
                                    currency          : µ._currency,
                                    amount            : µ._pay_amount,
                                    country           : µ._country,
                                    },

                              success: function( wkOrder ) { µ._f_wait_off();//fjsIsLoadOFF();
                                    if(wkOrder.success==false){
                                          alert(wkOrder.message);
                                          return;
                                          }
                                    
                                    µ._f_view_payment/*fjsInitPayUI*/( wkOrder.message );

                                    }
                        });


                  }


                  
            
      µ._f_pay_end = function( resp ){
      //..................................   

            $('#md-pay-succes').modal('show');
            return;            
      
            if( resp.success == true){
                  $('#div-payterminal').hide();
                  $('#div-pay-error').hide();

                  µ._f_load_pay_list( µ._pay_id );
                  $('#div-pay-success').show();
                  }
                  
            else{
                  //$('#div-payterminal').hide();
                  $('#pay-msg-error').text( resp.message )
                  $('#div-pay-error').show();

                  //µ._f_load_pay_list( µ._pay_id );
                  $('#div-pay-success').hide();

                  }


            }               


      µ._f_init_stripe = function (_key) {
      //..........................................

            µ._pay_pub_key = _key;
            µ._stripe_ = Stripe(_key); //Stripe.setPublishableKey( "" );

            // Create an instance of Elements.
            µ._stripe_elements = this._stripe_.elements({
                  locale: 'auto' //window.__exampleLocale
                  });


            µ._f_build_card_form();


      }


      
      //@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@

      /*********************************
      ** Process Order Payment
      */
      µ._f_do_payment_create = function () {
      //....................................................


            µ.Lg('::::: Event Pay SCA Create = ' + µ._currency);

            if (µ._cbk_before_pay) µ._cbk_before_pay();

              

            µ._f_ajax(
                  // request url
                  (µ._api_path + µ._API_PAY),

                  // request data
                  //rdata,
                  {//                  data: fjxRData( 'initOrder' ), 
                                    action            : 'payScaCreate',
                                    is_live           : µ._is_live,
                                    pay_id            : µ._pay_id,
                                    currency          : µ._currency,
                                    country           : µ._country,
                                    amount            : µ._pay_amount,


                                    client_name       : µ._client_name,
                                    client_email      : µ._client_email,
                                    client_address    : µ._client_address,
                                    client_city       : µ._client_city,
                                    client_phone      : µ._client_phone,

                                    payment_method_id : µ._payment_method_id,
                                    payment_intent_id : µ._payment_intent_id,
                                    payment_card_brand: µ._payment_card_brand,
                                    
                                    cotis_id            : µ._cotis_id,
                                    cotis_assure        : µ._cotis_assure
                                    },


                  // request method
                  'POST',

                  // callback func
                  function (resp) {

                        

                        // - - - - - -  Partial Success but Require SCA User Action
                        if (resp.message && resp.message.require_user_action == true) {
                              µ._f_pay_sca_handle(resp.message);
                              return;
                        }


                        // save cart data//µ._data = resp.message.data;

                        if (resp.success == true){
                                  Swal.fire({
                                      title: µ.LB_PAY_CONFIRM_TITLE,
                                      text: µ.LB_PAY_CONFIRM_TEXT,
                                      icon: 'success',
                                      showCancelButton: false,
                                      confirmButtonColor: '#3085d6',
                                      //cancelButtonColor: '#d33',
                                      confirmButtonText: 'Ok'
                                  }).then((result) => {
                                      if (result.isConfirmed) {
                                          location.reload(true);
                                      }
                                  });

                              //µ.notify_success('Paiement accepté', 'Votre paiement a été enregistré avec succes. Merci d\'avoir utilisé notre service.');
                              } 

                        else µ.notify_error('Echec de paiement', (resp.message.error_message + ' [' + resp.message.error_code + ']'));

                        // View Payment Result
                        if (µ._cbk_after_pay) µ._cbk_after_pay(resp);
                        else µ._f_pay_end(resp);

                  }, true

            );
      }

      µ._f_do_payment_confirm = function () {
      //....................................................


            µ.Lg('::::: Event Pay SCA Create = ' + µ._currency);

            if (µ._cbk_before_pay) µ._cbk_before_pay();

              

            µ._f_ajax(
                  // request url
                  (µ._api_path + µ._API_PAY),

                  // request data
                  {//                  data: fjxRData( 'initOrder' ), 
                                    action            : 'payScaConfirm',
                                    is_live           : µ._is_live,
                                    pay_id            : µ._pay_id,
                                    currency          : µ._currency,
                                    country           : µ._country,
                                    amount            : µ._pay_amount,

                                    client_name       : µ._client_name,
                                    client_email      : µ._client_email,
                                    client_address    : µ._client_address,
                                    client_city       : µ._client_city,
                                    client_phone      : µ._client_phone,

                                    payment_method_id : µ._payment_method_id,
                                    payment_intent_id : µ._payment_intent_id,
                                    payment_card_brand: µ._payment_card_brand,
                                    
                                    cotis_id            : µ._cotis_id,
                                    cotis_assure        : µ._cotis_assure
                                    },


                  // request method
                  'POST',

                  // callback func
                  function (resp) {



                        if (resp.success == true) {
                              
                                  Swal.fire({
                                      title: µ.LB_PAY_CONFIRM_TITLE,
                                      text: µ.LB_PAY_CONFIRM_TEXT,
                                      icon: 'success',
                                      showCancelButton: false,
                                      confirmButtonColor: '#3085d6',
                                      //cancelButtonColor: '#d33',
                                      confirmButtonText: 'Ok'
                                  }).then((result) => {
                                      if (result.isConfirmed) {
                                          location.reload(true);
                                      }
                                  });
                              //µ.notify_success('Paiement confirmé', 'Votre paiement a été enregistré avec succes. Merci d\'avoir utilisé notre service.');
                              }


                        else µ.notify_error('Echec de paiement', (resp.message.error_message+ ' [' + resp.message.error_code + ']')  );

                        // View Payment Result
                        if (µ._cbk_after_pay) µ._cbk_after_pay(resp);
                        else µ._f_pay_end(resp);

                  }, true

            );
      }



      µ._f_pay_sca_handle = function (sca_response) {
            //..................................                  

            // Use Stripe.js to handle required card action
            µ._stripe_.handleCardAction(
                  sca_response.pay_action_data.payment_intent_client_secret
                  )
                  .then(function (result) {
                        if (result.error) {
                              // Show error in payment form
                              µ.notify_error(
                                    µ._labels.NTF_TIT_PAY_ERR + ' (SCA Authentication)',
                                    result.error.message
                                    );
                        }
                        else {
                              // The card action has been handled
                              // The PaymentIntent can be confirmed again on the server

                              µ._payment_intent_id = result.paymentIntent.id;
                              
                              µ._f_do_payment_confirm();
                              
                        }
                  });
      }



      // Manage Strip CreateToken result:  Called is success
      µ._f_pay_sca_card_start = function () {
            //....................................
            var res_valid = µ._f_do_validation();
            console.log(res_valid);

            // µµµµµµµµ debug µµµµµµµµ
            if (res_valid === false) return;


            µ.Lg('START Stripe createPaymentMethod  . . .  ... ...');
            µ._f_wait_on();

            // Get Payment additional information
            µ._client_name          = $('#nxp-cc-holdername').val();
            µ._client_email         = $('#nxp-bi-email').val();
            µ._client_address       = $('#nxp-bi-street').val();
            µ._client_city          = $('#nxp-bi-city').val();
            µ._client_phone         = $('#nxp-bi-phone').val();

            µ._cotis_id             = $('#vf_cotis_id').val();
            µ._cotis_assure         = $('#vf_cotis_assure').val();


            var payData = {
                  billing_details: {
                        name: ($('#nxp-cc-holdername').val()),

                        email: ($('#nxp-bi-email').val()),

                        address: {

                              city: ($('#nxp-bi-city').val()),

                              country: µ._country,

                              line1: $('#nxp-bi-street').val(),

                              //line2       :     '',
                              //postal_code :     $('#nxp-bi-zip').val(),
                              //state       :     $('#nxp-bi-state').val(),
                        }
                  }
            };

            µ._stripe_.createPaymentMethod( 
                        'card',
                        µ._stripe_cardNumber,
                        payData
                        )

                  .then(function (result) {
                        µ._f_wait_off();

                        // = = = = =  E-R-R-O-R
                        if (result.error) {
                              // Show error in payment form
                              console.log('ERROR: ' + JSON.stringify(result.error));


                              µ.notify_error(µ._labels.NTF_TIT_PAY_ERR, result.error.message);
                              return true;
                              }


                        // = = = = =  S-U-C-C-E-S-S
                        else {
                              // Send paymentMethod.id to server
                              console.log('SUCCESS : ' + JSON.stringify(result));

                              µ._payment_method_id = result.paymentMethod.id;
                              µ._payment_card_brand = result.paymentMethod.card.brand;

                              µ._f_do_payment_create(result);
                              return;

                        }
                  });


      };

      µ._f_build_card_form = function () {
      //.....................................


            var elements = µ._stripe_elements;

            // Floating labels
            var inputs = document.querySelectorAll('.x-nxp-form .input');
            Array.prototype.forEach.call(inputs, function (input) {

                  input.addEventListener('focus', function () {
                        input.classList.add('focused');
                        });

                  input.addEventListener('blur', function () {
                        input.classList.remove('focused');
                        });

                  input.addEventListener('keyup', function () {
                        if (input.value.length === 0) {
                              input.classList.add('empty');
                              }
                        else {
                              input.classList.remove('empty');
                              }
                        });

            });

            var elementStyles = {
                  base: {

                        color: '#32325D',
                        fontWeight: 500,
                        fontFamily: 'Source Code Pro, Consolas, Menlo, monospace',
                        fontSize: '16px',
                        fontSmoothing: 'antialiased',

                        '::placeholder': {
                              color: '#CFD7DF',
                              },
                        ':-webkit-autofill': {
                              color: '#e39f48',
                              },
                  },

                  invalid: {
                        color: '#E25950',

                        '::placeholder': {
                              color: '#FFCCA5',
                        },
                  },
            };


            var elementClasses = {
                  focus: 'focused',
                  empty: 'empty',
                  invalid: 'invalid',
            };


            var cardNumber = elements.create('cardNumber', {
                  style: elementStyles,
                  classes: elementClasses,
            });
            cardNumber.mount('#nxp-cc-number');


            var cardExpiry = elements.create('cardExpiry', {
                  style: elementStyles,
                  classes: elementClasses,
            });
            cardExpiry.mount('#nxp-cc-expiry');

            var cardCvc = elements.create('cardCvc', {
                  style: elementStyles,
                  classes: elementClasses,
            });
            cardCvc.mount('#nxp-cc-cvv');

            µ._stripe_cardNumber = cardNumber;
            µ._stripe_cardExpiry = cardExpiry;
            µ._stripe_cardCvc = cardCvc;

            //registerElements([cardNumber, cardExpiry, cardCvc], 'x-nxp-form');

      }



      µ._f_do_validation = function(){
      //..................................                  
                  
            var form =   $("#x-nxp-form")[0];         
            
            var isvalid = form.checkValidity();
            if (! isvalid ) {
            
                        console.log('***** Validation Error !');
                          event.preventDefault();
                          event.stopPropagation();

                        }
                  form.classList.add('was-validated');

            var mnt = $('#ref_total_pay').val();
            if( mnt == '' ||mnt == 0){

                  µ.notify_error('Aucun montant à payer (' + mnt + ')', 'Saisir un montant valide pour effectuer un paiement.')
                  isvalid = false;
                  }

                  
            return isvalid;

            }



            µ._f_capFirst = function(string) {
            // . . . . . . . . . . . . . . . . 
                        return string.charAt(0).toUpperCase() + string.slice(1);
                    };
                    
            µ._f_getRandomInt = function(min, max) {
            // . . . . . . . . . . . . . . . . 
                            return Math.floor(Math.random() * (max - min)) + min;
                    };
                    
            µ._f_generateName = function(){
            // . . . . . . . . . . . . . . . . 
                          var name1 = ["abandoned","able","absolute","adorable","adventurous","academic","acceptable","acclaimed","accomplished","accurate","aching","acidic","acrobatic","active","actual","adept","admirable","admired","adolescent","adorable","adored","advanced","afraid","affectionate","aged","aggravating","aggressive","agile","agitated","agonizing","agreeable","ajar","alarmed","alarming","alert","alienated","alive","all","altruistic","amazing","ambitious","ample","amused","amusing","anchored","ancient","angelic","angry","anguished","animated","annual","another","antique","anxious","any","apprehensive","appropriate","apt","arctic","arid","aromatic","artistic","ashamed","assured","astonishing","athletic","attached","attentive","attractive","austere","authentic","authorized","automatic","avaricious","average","aware","awesome","awful","awkward","babyish","bad","back","baggy","bare","barren","basic","beautiful","belated","beloved","beneficial","better","best","bewitched","big","big-hearted","biodegradable","bite-sized","bitter","black","black-and-white","bland","blank","blaring","bleak","blind","blissful","blond","blue","blushing","bogus","boiling","bold","bony","boring","bossy","both","bouncy","bountiful","bowed","brave","breakable","brief","bright","brilliant","brisk","broken","bronze","brown","bruised","bubbly","bulky","bumpy","buoyant","burdensome","burly","bustling","busy","buttery","buzzing","calculating","calm","candid","canine","capital","carefree","careful","careless","caring","cautious","cavernous","celebrated","charming","cheap","cheerful","cheery","chief","chilly","chubby","circular","classic","clean","clear","clear-cut","clever","close","closed","cloudy","clnxpess","clumsy","cluttered","coarse","cold","colorful","colorless","colossal","comfortable","common","compassionate","competent","complete","complex","complicated","composed","concerned","concrete","confused","conscious","considerate","constant","content","conventional","cooked","cool","cooperative","coordinated","corny","corrupt","costly","courageous","courteous","crafty","crazy","creamy","creative","creepy","criminal","crisp","critical","crooked","crowded","crnxp","crushing","cuddly","cultivated","cultured","cumbersome","curly","curvy","cute","cylindrical","damaged","damp","dangerous","dapper","daring","darling","dark","dazzling","dead","deadly","deafening","dear","dearest","decent","decimal","decisive","deep","defenseless","defensive","defiant","deficient","definite","definitive","delayed","delectable","delicious","delightful","delirious","demanding","dense","dental","dependable","dependent","descriptive","deserted","detailed","determined","devoted","different","difficult","digital","diligent","dim","dimpled","dimwitted","direct","disastrous","discrete","disfigured","disgusting","disloyal","dismal","distant","downright","dreary","dirty","disguised","dishonest","dismal","distant","distinct","distorted","dizzy","dopey","doting","double","downright","drab","drafty","dramatic","dreary","droopy","dry","dual","dull","dutiful","each","eager","earnest","early","easy","easy-going","ecstatic","edible","educated","elaborate","elastic","elated","elderly","electric","elegant","elementary","elliptical","embarrassed","embellished","eminent","emotional","empty","enchanted","enchanting","energetic","enlightened","enormous","enraged","entire","envious","equal","equatorial","essential","esteemed","ethical","euphoric","even","evergreen","everlasting","every","evil","exalted","excellent","exemplary","exhausted","excitable","excited","exciting","exotic","expensive","experienced","expert","extraneous","extroverted","extra-large","extra-small","fabulous","failing","faint","fair","faithful","fake","false","familiar","famous","fancy","fantastic","far","faraway","far-flung","far-off","fast","fat","fatal","fatherly","favorable","favorite","fearful","fearless","feisty","feline","female","feminine","few","fickle","filthy","fine","finished","firm","first","firsthand","fitting","fixed","flaky","flamboyant","flashy","flat","flawed","flawless","flickering","flimsy","flippant","flowery","fluffy","fluid","flustered","focused","fond","foolhardy","foolish","forceful","forked","formal","forsaken","forthright","fortunate","fragrant","frail","frank","frayed","free","French","fresh","frequent","friendly","frightened","frightening","frigid","frilly","frizzy","frivolous","front","frosty","frozen","frugal","fruitful","full","fumbling","functional","funny","fussy","fuzzy","gargantuan","gaseous","general","generous","gentle","genuine","giant","giddy","gigantic","gifted","giving","glamorous","glaring","glass","gleaming","gleeful","glistening","glittering","gloomy","glorious","glossy","glum","golden","good","good-natured","gorgeous","graceful","gracious","grand","grandiose","granular","grateful","grave","gray","great","greedy","green","gregarious","grim","grimy","gripping","grizzled","gross","grotesque","grouchy","grounded","growing","growling","grown","grubby","gruesome","grumpy","guilty","gullible","gummy","hairy","half","handmade","handsome","handy","happy","happy-go-lucky","hard","hard-to-find","harmful","harmless","harmonious","harsh","hasty","hateful","haunting","healthy","heartfelt","hearty","heavenly","heavy","hefty","helpful","helpless","hidden","hideous","high","high-level","hilarious","hoarse","hollow","homely","honest","honorable","honored","hopeful","horrible","hospitable","hot","huge","humble","humiliating","humming","humongous","hungry","hurtful","husky","icky","icy","ideal","idealistic","identical","idle","idiotic","idolized","ignorant","ill","illegal","ill-fated","ill-informed","illiterate","illustrious","imaginary","imaginative","immaculate","immaterial","immediate","immense","impassioned","impeccable","impartial","imperfect","imperturbable","impish","impolite","important","impossible","impractical","impressionable","impressive","improbable","impure","inborn","incomparable","incompatible","incomplete","inconsequential","incredible","indelible","inexperienced","indolent","infamous","infantile","infatuated","inferior","infinite","informal","innocent","insecure","insidious","insignificant","insistent","instructive","insubstantial","intelligent","intent","intentional","interesting","internal","international","intrepid","ironclad","irresponsible","irritating","itchy","jaded","jagged","jam-packed","jaunty","jealous","jittery","joint","jolly","jovial","joyful","joyous","jubilant","judicious","juicy","jumbo","junior","jumpy","juvenile","kaleidoscopic","keen","key","kind","kindhearted","kindly","klutzy","knobby","knotty","knowledgeable","knowing","known","kooky","kosher","lame","lanky","large","last","lasting","late","lavish","lawful","lazy","leading","lean","leafy","left","legal","legitimate","light","lighthearted","likable","likely","limited","limp","limping","linear","lined","liquid","little","live","lively","livid","loathsome","lone","lonely","long","long-term","loose","lopsided","lost","loud","lovable","lovely","loving","low","loyal","lucky","lumbering","luminous","lumpy","lustrous","luxurious","mad","made-up","magnificent","majestic","major","male","mammoth","married","marvelous","masculine","massive","mature","meager","mealy","mean","measly","meaty","medical","mediocre","medium","meek","mellow","melodic","memorable","menacing","merry","messy","metallic","mild","milky","mindless","miniature","minor","minty","miserable","miserly","misguided","misty","mixed","modern","modest","moist","monstrous","monthly","monumental","moral","mortified","motherly","motionless","mountainous","muddy","muffled","multicolored","mundane","murky","mushy","musty","muted","mysterious","naive","narrow","nasty","natural","naughty","nautical","near","neat","necessary","needy","negative","neglected","negligible","neighboring","nervous","new","next","nice","nifty","nimble","nippy","nocturnal","noisy","nonstop","normal","notable","noted","noteworthy","novel","noxious","numb","nutritious","nutty","obedient","obese","oblong","oily","oblong","obvious","occasional","odd","oddball","offbeat","offensive","official","old","old-fashioned","only","open","optimal","optimistic","opulent","orange","orderly","organic","ornate","ornery","ordinary","original","other","our","outlying","outgoing","outlandish","outrageous","outstanding","oval","overcooked","overdue","overjoyed","overlooked","palatable","pale","paltry","parallel","parched","partial","passionate","past","pastel","peaceful","peppery","perfect","perfumed","periodic","perky","personal","pertinent","pesky","pessimistic","petty","phony","physical","piercing","pink","pitiful","plain","plaintive","plastic","playful","pleasant","pleased","pleasing","plump","plush","polished","polite","political","pointed","pointless","poised","poor","popular","portly","posh","positive","possible","potable","powerful","powerless","practical","precious","present","prestigious","pretty","precious","previous","pricey","prickly","primary","prime","pristine","private","prize","probable","productive","profitable","profuse","proper","proud","prudent","punctual","pungent","puny","pure","purple","pushy","putrid","puzzled","puzzling","quaint","qualified","quarrelsome","quarterly","queasy","querulous","questionable","quick","quick-witted","quiet","quintessential","quirky","quixotic","quizzical","radiant","ragged","rapid","rare","rash","raw","recent","reckless","rectangular","ready","real","realistic","reasonable","red","reflecting","regal","regular","reliable","relieved","remarkable","remorseful","remote","repentant","required","respectful","responsible","repulsive","revolving","rewarding","rich","rigid","right","ringed","ripe","roasted","robust","rosy","rotating","rotten","rough","round","rowdy","royal","rubbery","rundown","ruddy","rude","runny","rural","rusty","sad","safe","salty","same","sandy","sane","sarcastic","sardonic","satisfied","scaly","scarce","scared","scary","scented","scholarly","scientific","scornful","scratchy","scrawny","second","secondary","second-hand","secret","µ-assured","µ-reliant","µish","sentimental","separate","serene","serious","serpentine","several","severe","shabby","shadowy","shady","shallow","shameful","shameless","sharp","shimmering","shiny","shocked","shocking","shoddy","short","short-term","showy","shrill","shy","sick","silent","silky","silly","silver","similar","simple","simplistic","sinful","single","sizzling","skeletal","skinny","sleepy","slight","slim","slimy","slippery","slow","slushy","small","smart","smoggy","smooth","smug","snappy","snarling","sneaky","sniveling","snoopy","sociable","soft","soggy","solid","somber","some","spherical","sophisticated","sore","sorrowful","soulful","soupy","sour","Spanish","sparkling","sparse","specific","spectacular","speedy","spicy","spiffy","spirited","spiteful","splendid","spotless","spotted","spry","square","squeaky","squiggly","stable","staid","stained","stale","standard","starchy","stark","starry","steep","sticky","stiff","stimulating","stingy","stormy","straight","strange","steel","strict","strident","striking","striped","strong","studious","stunning","stupendous","stupid","sturdy","stylish","subdued","submissive","substantial","subtle","suburban","sudden","sugary","sunny","super","superb","superficial","superior","supportive","sure-footed","surprised","suspicious","svelte","sweaty","sweet","sweltering","swift","sympathetic","tall","talkative","tame","tan","tangible","tart","tasty","tattered","taut","tedious","teeming","tempting","tender","tense","tepid","terrible","terrific","testy","thankful","that","these","thick","thin","third","thirsty","this","thorough","thorny","those","thoughtful","threadbare","thrifty","thunderous","tidy","tight","timely","tinted","tiny","tired","torn","total","tough","traumatic","treasured","tremendous","tragic","trained","tremendous","triangular","tricky","trifling","trim","trivial","troubled","true","trusting","trustworthy","trusty","truthful","tubby","turbulent","twin","ugly","ultimate","unacceptable","unaware","uncomfortable","uncommon","unconscious","understated","unequaled","uneven","unfinished","unfit","unfolded","unfortunate","unhappy","unhealthy","uniform","unimportant","unique","united","unkempt","unknown","unlawful","unlined","unlucky","unnatural","unpleasant","unrealistic","unripe","unruly","unµish","unsightly","unsteady","unsung","untidy","untimely","untried","untrue","unused","unusual","unwelcome","unwieldy","unwilling","unwitting","unwritten","upbeat","upright","upset","urban","usable","used","useful","useless","utilized","utter","vacant","vague","vain","valid","valuable","vapid","variable","vast","velvety","venerated","vengeful","verifiable","vibrant","vicious","victorious","vigilant","vigorous","villainous","violet","violent","virtual","virtuous","visible","vital","vivacious","vivid","voluminous","wan","warlike","warm","warmhearted","warped","wary","wasteful","watchful","waterlogged","watery","wavy","wealthy","weak","weary","webbed","wee","weekly","weepy","weighty","weird","welcome","well-documented","well-groomed","well-informed","well-lit","well-made","well-off","well-to-do","well-worn","wet","which","whimsical","whirlwind","whispered","white","whole","whopping","wicked","wide","wide-eyed","wiggly","wild","willing","wilted","winding","windy","winged","wiry","wise","witty","wobbly","woeful","wonderful","wooden","woozy","wordy","worldly","worn","worried","worrisome","worse","worst","worthless","worthwhile","worthy","wrathful","wretched","writhing","wrong","wry","yawning","yearly","yellow","yellowish","young","youthful","yummy","zany","zealous","zesty","zigzag","rocky"];
                    
                          var name2 = ["people","history","way","art","world","information","map","family","government","health","system","computer","meat","year","thanks","music","person","reading","method","data","food","understanding","theory","law","bird","literature","problem","software","control","knowledge","power","ability","economics","love","internet","television","science","library","nature","fact","product","idea","temperature","investment","area","society","activity","story","industry","media","thing","oven","community","definition","safety","quality","development","language","management","player","variety","video","week","security","country","exam","movie","organization","equipment","physics","analysis","policy","series","thought","basis","boyfriend","direction","strategy","technology","army","camera","freedom","paper","environment","child","instance","month","truth","marketing","university","writing","article","department","difference","goal","news","audience","fishing","growth","income","marriage","user","combination","failure","meaning","medicine","philosophy","teacher","communication","night","chemistry","disease","disk","energy","nation","road","role","soup","advertising","location","success","addition","apartment","education","math","moment","painting","politics","attention","decision","event","property","shopping","student","wood","competition","distribution","entertainment","office","population","president","unit","category","cigarette","context","introduction","opportunity","performance","driver","flight","length","magazine","newspaper","relationship","teaching","cell","dealer","debate","finding","lake","member","message","phone","scene","appearance","association","concept","customer","death","discussion","housing","inflation","insurance","mood","woman","advice","blood","effort","expression","importance","opinion","payment","reality","responsibility","situation","skill","statement","wealth","application","city","county","depth","estate","foundation","grandmother","heart","perspective","photo","recipe","studio","topic","collection","depression","imagination","passion","percentage","resource","setting","ad","agency","college","connection","criticism","debt","description","memory","patience","secretary","solution","administration","aspect","attitude","director","personality","psychology","recommendation","response","selection","storage","version","alcohol","argument","complaint","contract","emphasis","highway","loss","membership","possession","preparation","steak","union","agreement","cancer","currency","employment","engineering","entry","interaction","limit","mixture","preference","region","republic","seat","tradition","virus","actor","classroom","delivery","device","difficulty","drama","election","engine","football","guidance","hotel","match","owner","priority","protection","suggestion","tension","variation","anxiety","atmosphere","awareness","bread","climate","comparison","confusion","construction","elevator","emotion","employee","employer","guest","height","leadership","mall","manager","operation","recording","respect","sample","transportation","boring","charity","cousin","disaster","editor","efficiency","excitement","extent","feedback","guitar","homework","leader","mom","outcome","permission","presentation","promotion","reflection","refrigerator","resolution","revenue","session","singer","tennis","basket","bonus","cabinet","childhood","church","clothes","coffee","dinner","drawing","hair","hearing","initiative","judgment","lab","measurement","mode","mud","orange","poetry","police","possibility","procedure","queen","ratio","relation","restaurant","satisfaction","sector","signature","significance","song","tooth","town","vehicle","volume","wife","accident","airport","appointment","arrival","assumption","baseball","chapter","committee","conversation","database","enthusiasm","error","explanation","farmer","gate","girl","hall","historian","hospital","injury","instruction","maintenance","manufacturer","meal","perception","pie","poem","presence","proposal","reception","replacement","revolution","river","son","speech","tea","village","warning","winner","worker","writer","assistance","breath","buyer","chest","chocolate","conclusion","contribution","cookie","courage","desk","drawer","establishment","examination","garbage","grocery","honey","impression","improvement","independence","insect","inspection","inspector","king","ladder","menu","penalty","piano","potato","profession","professor","quantity","reaction","requirement","salad","sister","supermarket","tongue","weakness","wedding","affair","ambition","analyst","apple","assignment","assistant","bathroom","bedroom","beer","birthday","celebration","championship","cheek","client","consequence","departure","diamond","dirt","ear","fortune","friendship","funeral","gene","girlfriend","hat","indication","intention","lady","midnight","negotiation","obligation","passenger","pizza","platform","poet","pollution","recognition","reputation","shirt","speaker","stranger","surgery","sympathy","tale","throat","trainer","uncle","youth","time","work","film","water","money","example","while","business","study","game","life","form","air","day","place","number","part","field","fish","back","process","heat","hand","experience","job","book","end","point","type","home","economy","value","body","market","guide","interest","state","radio","course","company","price","size","card","list","mind","trade","line","care","group","risk","word","fat","force","key","light","training","name","school","top","amount","level","order","practice","research","sense","service","piece","web","boss","sport","fun","house","page","term","test","answer","sound","focus","matter","kind","soil","board","oil","picture","access","garden","range","rate","reason","future","site","demand","exercise","image","case","cause","coast","action","age","bad","boat","record","result","section","building","mouse","cash","class","period","plan","store","tax","side","subject","space","rule","stock","weather","chance","figure","man","model","source","beginning","earth","program","chicken","design","feature","head","material","purpose","question","rock","salt","act","birth","car","dog","object","scale","sun","note","profit","rent","speed","style","war","bank","craft","half","inside","outside","standard","bus","exchange","eye","fire","position","pressure","stress","advantage","benefit","box","frame","issue","step","cycle","face","item","metal","paint","review","room","screen","structure","view","account","ball","discipline","medium","share","balance","bit","black","bottom","choice","gift","impact","machine","shape","tool","wind","address","average","career","culture","morning","pot","sign","table","task","condition","contact","credit","egg","hope","ice","network","north","square","attempt","date","effect","link","post","star","voice","capital","challenge","friend","µ","shot","brush","couple","exit","front","function","lack","living","plant","plastic","spot","summer","taste","theme","track","wing","brain","button","click","desire","foot","gas","influence","notice","rain","wall","base","damage","distance","feeling","pair","savings","staff","sugar","target","text","animal","author","budget","discount","file","ground","lesson","minute","officer","phase","reference","register","sky","stage","stick","title","trouble","bowl","bridge","campaign","character","club","edge","evidence","fan","letter","lock","maximum","novel","option","pack","park","quarter","skin","sort","weight","baby","background","carry","dish","factor","fruit","glass","joint","master","muscle","red","strength","traffic","trip","vegetable","appeal","chart","gear","ideal","kitchen","land","log","mother","net","party","principle","relative","sale","season","signal","spirit","street","tree","wave","belt","bench","commission","copy","drop","minimum","path","progress","project","sea","south","status","stuff","ticket","tour","angle","blue","breakfast","confidence","daughter","degree","doctor","dot","dream","duty","essay","father","fee","finance","hour","juice","luck","milk","mouth","peace","pipe","stable","storm","substance","team","trick","afternoon","bat","beach","blank","catch","chain","consideration","cream","crew","detail","gold","interview","kid","mark","mission","pain","pleasure","score","screw","sex","shop","shower","suit","tone","window","agent","band","bath","block","bone","calendar","candidate","cap","coat","contest","corner","court","cup","district","door","east","finger","garage","guarantee","hole","hook","implement","layer","lecture","lie","manner","meeting","nose","parking","partner","profile","rice","routine","schedule","swimming","telephone","tip","winter","airline","bag","battle","bed","bill","bother","cake","code","curve","designer","dimension","dress","ease","emergency","evening","extension","farm","fight","gap","grade","holiday","horror","horse","host","husband","loan","mistake","mountain","nail","noise","occasion","package","patient","pause","phrase","proof","race","relief","sand","sentence","shoulder","smoke","stomach","string","tourist","towel","vacation","west","wheel","wine","arm","aside","associate","bet","blow","border","branch","breast","brother","buddy","bunch","chip","coach","cross","document","draft","dust","expert","floor","god","golf","habit","iron","judge","knife","landscape","league","mail","mess","native","opening","parent","pattern","pin","pool","pound","request","salary","shame","shelter","shoe","silver","tackle","tank","trust","assist","bake","bar","bell","bike","blame","boy","brick","chair","closet","clue","collar","comment","conference","devil","diet","fear","fnxp","glove","jacket","lunch","monitor","mortgage","nurse","pace","panic","peak","plane","reward","row","sandwich","shock","spite","spray","surprise","till","transition","weekend","welcome","yard","alarm","bend","bicycle","bite","blind","bottle","cable","candle","clerk","cloud","concert","counter","flower","grandfather","harm","knee","lawyer","leather","load","mirror","neck","pension","plate","purple","ruin","ship","skirt","slice","snow","specialist","stroke","switch","trash","tune","zone","anger","award","bid","bitter","boot","bug","camp","candy","carpet","cat","champion","channel","clock","comfort","cow","crack","engineer","entrance","fault","grass","guy","hell","highlight","incident","island","joke","jury","leg","lip","mate","motor","nerve","passage","pen","pride","priest","prize","promise","resident","resort","ring","roof","rope","sail","scheme","script","sock","station","toe","tower","truck","witness","can","will","other","use","make","good","look","help","go","great","being","still","public","read","keep","start","give","human","local","general","specific","long","play","feel","high","put","common","set","change","simple","past","big","possible","particular","major","personal","current","national","cut","natural","physical","show","try","check","second","call","move","pay","let","increase","single","individual","turn","ask","buy","guard","hold","main","offer","potential","professional","international","travel","cook","alternative","special","working","whole","dance","excuse","cold","commercial","low","purchase","deal","primary","worth","fall","necessary","positive","produce","search","present","spend","talk","creative","tell","cost","drive","green","support","glad","remove","return","run","complex","due","effective","middle","regular","reserve","independent","leave","original","reach","rest","serve","watch","beautiful","charge","active","break","negative","safe","stay","visit","visual","affect","cover","report","rise","walk","white","junior","pick","unique","classic","final","lift","mix","private","stop","teach","western","concern","familiar","fly","official","broad","comfortable","gain","rich","save","stand","young","heavy","lead","listen","valuable","worry","handle","leading","meet","release","sell","finish","normal","press","ride","secret","spread","spring","tough","wait","brown","deep","display","flow","hit","objective","shoot","touch","cancel","chemical","cry","dump","extreme","push","conflict","eat","fill","formal","jump","kick","opposite","pass","pitch","remote","total","treat","vast","abuse","beat","burn","deposit","print","raise","sleep","somewhere","advance","consist","dark","double","draw","equal","fix","hire","internal","join","kill","sensitive","tap","win","attack","claim","constant","drag","drink","guess","minor","pull","raw","soft","solid","wear","weird","wonder","annual","count","dead","doubt","feed","forever","impress","repeat","round","sing","slide","strip","wish","combine","command","dig","divide","equivalent","hang","hunt","initial","march","mention","spiritual","survey","tie","adult","brief","crazy","escape","gather","hate","prior","repair","rough","sad","scratch","sick","strike","employ","external","hurt","illegal","laugh","lay","mobile","nasty","ordinary","respond","royal","senior","split","strain","struggle","swim","train","upper","wash","yellow","convert","crash","dependent","fold","funny","grab","hide","miss","permit","quote","recover","resolve","roll","sink","slip","spare","suspect","sweet","swing","twist","upstairs","usual","abroad","brave","calm","concentrate","estimate","grand","male","mine","prompt","quiet","refuse","regret","reveal","rush","shake","shift","shine","steal","suck","surround","bear","brilliant","dare","dear","delay","drunk","female","hurry","inevitable","invite","kiss","neat","pop","punch","quit","reply","representative","resist","rip","rub","silly","smile","spell","stretch","stupid","tear","temporary","tomorrow","wake","wrap","yesterday","Thomas","Tom","Lieuwe"];
                    
                          var name = µ._f_capFirst(name1[µ._f_getRandomInt(0, name1.length + 1)]) + ' ' + µ._f_capFirst(name2[µ._f_getRandomInt(0, name2.length + 1)]);
                          return name;
                    
                    };

            µ._f_generateCountry = function(){
            // . . . . . . . . . . . . . . . . 
                          var name1 = ['FR','GB','US','DZ','BE','SA','AU','NZ','DE','IT'];
                          var name = name1[µ._f_getRandomInt(0, name1.length -1)];
                          console.log('......... Country : '+name);
                          return name;
                    
                    };
            

}; // # . # . # . # . #  end module # . # . # . # . # 

                  

/*
::::::::::::::::::::::::::::::::::::::::::::::
:::::  Public Interface   :::::::::::::::::::
::::::::::::::::::::::::::::::::::::::::::::::
*/
NecxPay.prototype = {


      /** Set Client for Cart Buyer information */
      setClient : function (
            c_name,
            c_email,
            c_phone,
            c_city,
            c_country_code,
            c_adr1,
            c_postcode,
            c_state
      ){

            this.client_from_crm = 1;

            // . . . . .  buyer info
            this._set_el_value('nxp-bi-fullname',     c_name);
            this._set_el_value('nxp-bi-street',       c_adr1);
            this._set_el_value('nxp-bi-email',        c_email);
            this._set_el_value('nxp-bi-phone',        c_phone);
            this._set_el_value('nxp-bi-city',         c_city);
            this._set_el_value('nxp-bi-state',        c_state);
            this._set_el_value('nxp-bi-zip',          c_postcode);

            //this._set_el_value('nxp-bi-country',      c_country_code);
            $('#_nxp-bi-country').val(c_country_code);
            this._country = c_country_code;

            if(this.is_started == true) 
                        this.setCountry( c_country_code );

      },


      initPayment :  function (  _pay_id, _country, _currency ){
      //---------------------------------------
            
            return this._f_init_payment( _pay_id, _country, _currency);
            },

      doCardPaymentSCA :  function (   ){
      //---------------------------------------
            
            return this._f_pay_sca_card_start(); //start_payment_SCA_onetime 
            },

      setPayCountry :  function ( country  ){
      //---------------------------------------
            
            return this._f_set_pay_country( country );
            },
      setPayCurrency :  function ( currency  ){
      //---------------------------------------
            
            return this._f_set_pay_currency( currency );
            },

      setPayAmount :  function ( amount  ){
      //---------------------------------------
            
            return this._f_set_pay_amount( amount );
            },


      getPayToken :  function (  ){
      //---------------------------------------              
                  return this._pay_token;
                  },


      toggle :  function ( elid  ){
      //---------------------------------------
                                                      
                  return $('#' + elid).toggle();
                  },

      /** ::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::
       *   P A Y M E N T   API
       */

       setPayKey : function( _key ){
      //----------------------------
                  // this._pay_pub_key =  _key; 
                  // if(Stripe) Stripe.setPublishableKey( _key );

                  this._f_init_stripe(_key)
                  
                  
                  },
          


      setApiPath : function ( path  ){
      //-----------------------------------------
                        this._api_path = path;
                        },                  

      setPayToken: function ( pay_token ) {
      //----------------------------------------
      
            this._pay_token = pay_token;
      },    



      setLive: function (_val_) {
      //-------------------------------
            this._is_live = _val_;
            console.log('Live mode: ' + _val_ );
            },


      setCallbackAfterPay: function (_cbk_) {
      //--------------------------------------
            this._cbk_after_pay = (_cbk_);
      },



      notify: function( type, title, message){
            this._notify(type, title, message);
            },

      cardTest :  function ( _sel, _country){
      //---------------------------------------
                  var TestCountry = this._f_generateCountry(); //_country.toUpperCase();
                  var cc_num = _sel.value;
                  var cc_name = this._f_generateName();
                  var buy_name = this._f_generateName();

                  $('#nxp-cc-number').val(cc_num);          //$('.card-number').val(cc_num);
                  $('#nxp-cc-cvc').val('123');           //$('.card-cvc').val('123');
                  $('#nxp-cc-month').val('05');             //$('.card-expiry-month').val('05');
                  $('#nxp-cc-year').val('2025');                         //$('.card-expiry-year').val('2025');
                  $('#nxp-cc-holdername').val(cc_name);                        //$('.card-holder-name').val(cc_name);
                  $('#nxp-cc-cvv').val('531');                         //$('.card-expiry-year').val('2025');

                  
                  // $('#nxp-bi-fullname').val(buy_name);                                  //$('.buyer').val(buy_name);
                  // $('#nxp-bi-street').val('Palace NOUR');                           //$('.address').val('Palace NOUR');
                  // $('#nxp-bi-city').val('Dubai');                                    //$('.city').val('Dubai');
                  // $('#nxp-bi-zip').val('EA50001');                                   //$('.zip').val('EA50001');
                  // $('#nxp-bi-state').val('EAD');                                     //$('.state').val('EAD');      
                  // $('#nxp-bi-country').val(TestCountry);                             //$('.country').val(TestCountry);
                  // $('.country').val(TestCountry);                             //$('.country').val(TestCountry);
                  // $('#nxp-bi-email').val('am@ultinow.com');                //contact.amapps@gmail.com $('.email').val('contact.amapps@gmail.com');
                  // $('#nxp-bi-phone').val('0058145112233');                           //$('.phone').val('0058145112233');
      
                  // $('#nxp-bi-country').val(TestCountry);
      
                  $('#nxp-accept').attr( 'checked', true );
      
                  }

                                    
      };// End Prototype