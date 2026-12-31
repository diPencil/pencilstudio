# SuperFeliz edge spacing

Horizontal sampling now stays monotonic while vertical depth preserves the curve. Both ends of the row are covered independently.

The 329-position browser runs were too slow and were stopped. The completed Chrome test in selected.cjs checks 11 positions across a cycle on a 1913px canvas. The largest measured background runs were 26px left and 24px right. The quarter-pixel geometric sweep in spacing.cjs projects 119px before and 25px after. See selected.log, spacing.log, mouse.log and gate.log. The home page mouse test uses meet-feliz-loop/evidence/loop.cjs.
