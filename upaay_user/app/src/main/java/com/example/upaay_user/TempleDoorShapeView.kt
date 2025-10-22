package com.example.upaay_user

import android.content.Context
import android.graphics.*
import android.util.AttributeSet
import android.view.View

class TempleArchView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null
) : View(context, attrs) {

    private val paint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.FILL
        color = Color.WHITE   // inside fill
    }

    private val borderPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE
        strokeWidth = 12f
        color = Color.parseColor("#FD7703") // orange border
    }

    override fun onDraw(canvas: Canvas) {
        super.onDraw(canvas)

        val w = width.toFloat()
        val h = height.toFloat()

        val path = Path().apply {
            moveTo(0f, h)
            lineTo(0f, h * 0.4f)

            // left arch curve
            cubicTo(
                w * 0.15f, h * 0.25f,   // control1
                w * 0.35f, h * 0.05f,   // control2
                w * 0.5f, 0f            // top peak
            )

            // right arch curve
            cubicTo(
                w * 0.65f, h * 0.05f,   // control1
                w * 0.85f, h * 0.25f,   // control2
                w, h * 0.4f             // end curve
            )

            lineTo(w, h)
            close()
        }

        // Fill inside
        canvas.drawPath(path, paint)
        // Border
        canvas.drawPath(path, borderPaint)
    }
}
