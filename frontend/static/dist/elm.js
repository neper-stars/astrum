(function(scope){
'use strict';

function F(arity, fun, wrapper) {
  wrapper.a = arity;
  wrapper.f = fun;
  return wrapper;
}

function F2(fun) {
  return F(2, fun, function(a) { return function(b) { return fun(a,b); }; })
}
function F3(fun) {
  return F(3, fun, function(a) {
    return function(b) { return function(c) { return fun(a, b, c); }; };
  });
}
function F4(fun) {
  return F(4, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return fun(a, b, c, d); }; }; };
  });
}
function F5(fun) {
  return F(5, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return fun(a, b, c, d, e); }; }; }; };
  });
}
function F6(fun) {
  return F(6, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return fun(a, b, c, d, e, f); }; }; }; }; };
  });
}
function F7(fun) {
  return F(7, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return fun(a, b, c, d, e, f, g); }; }; }; }; }; };
  });
}
function F8(fun) {
  return F(8, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) {
    return fun(a, b, c, d, e, f, g, h); }; }; }; }; }; }; };
  });
}
function F9(fun) {
  return F(9, fun, function(a) { return function(b) { return function(c) {
    return function(d) { return function(e) { return function(f) {
    return function(g) { return function(h) { return function(i) {
    return fun(a, b, c, d, e, f, g, h, i); }; }; }; }; }; }; }; };
  });
}

function A2(fun, a, b) {
  return fun.a === 2 ? fun.f(a, b) : fun(a)(b);
}
function A3(fun, a, b, c) {
  return fun.a === 3 ? fun.f(a, b, c) : fun(a)(b)(c);
}
function A4(fun, a, b, c, d) {
  return fun.a === 4 ? fun.f(a, b, c, d) : fun(a)(b)(c)(d);
}
function A5(fun, a, b, c, d, e) {
  return fun.a === 5 ? fun.f(a, b, c, d, e) : fun(a)(b)(c)(d)(e);
}
function A6(fun, a, b, c, d, e, f) {
  return fun.a === 6 ? fun.f(a, b, c, d, e, f) : fun(a)(b)(c)(d)(e)(f);
}
function A7(fun, a, b, c, d, e, f, g) {
  return fun.a === 7 ? fun.f(a, b, c, d, e, f, g) : fun(a)(b)(c)(d)(e)(f)(g);
}
function A8(fun, a, b, c, d, e, f, g, h) {
  return fun.a === 8 ? fun.f(a, b, c, d, e, f, g, h) : fun(a)(b)(c)(d)(e)(f)(g)(h);
}
function A9(fun, a, b, c, d, e, f, g, h, i) {
  return fun.a === 9 ? fun.f(a, b, c, d, e, f, g, h, i) : fun(a)(b)(c)(d)(e)(f)(g)(h)(i);
}




// EQUALITY

function _Utils_eq(x, y)
{
	for (
		var pair, stack = [], isEqual = _Utils_eqHelp(x, y, 0, stack);
		isEqual && (pair = stack.pop());
		isEqual = _Utils_eqHelp(pair.a, pair.b, 0, stack)
		)
	{}

	return isEqual;
}

function _Utils_eqHelp(x, y, depth, stack)
{
	if (x === y)
	{
		return true;
	}

	if (typeof x !== 'object' || x === null || y === null)
	{
		typeof x === 'function' && _Debug_crash(5);
		return false;
	}

	if (depth > 100)
	{
		stack.push(_Utils_Tuple2(x,y));
		return true;
	}

	/**_UNUSED/
	if (x.$ === 'Set_elm_builtin')
	{
		x = $elm$core$Set$toList(x);
		y = $elm$core$Set$toList(y);
	}
	if (x.$ === 'RBNode_elm_builtin' || x.$ === 'RBEmpty_elm_builtin')
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	/**/
	if (x.$ < 0)
	{
		x = $elm$core$Dict$toList(x);
		y = $elm$core$Dict$toList(y);
	}
	//*/

	for (var key in x)
	{
		if (!_Utils_eqHelp(x[key], y[key], depth + 1, stack))
		{
			return false;
		}
	}
	return true;
}

var _Utils_equal = F2(_Utils_eq);
var _Utils_notEqual = F2(function(a, b) { return !_Utils_eq(a,b); });



// COMPARISONS

// Code in Generate/JavaScript.hs, Basics.js, and List.js depends on
// the particular integer values assigned to LT, EQ, and GT.

function _Utils_cmp(x, y, ord)
{
	if (typeof x !== 'object')
	{
		return x === y ? /*EQ*/ 0 : x < y ? /*LT*/ -1 : /*GT*/ 1;
	}

	/**_UNUSED/
	if (x instanceof String)
	{
		var a = x.valueOf();
		var b = y.valueOf();
		return a === b ? 0 : a < b ? -1 : 1;
	}
	//*/

	/**/
	if (typeof x.$ === 'undefined')
	//*/
	/**_UNUSED/
	if (x.$[0] === '#')
	//*/
	{
		return (ord = _Utils_cmp(x.a, y.a))
			? ord
			: (ord = _Utils_cmp(x.b, y.b))
				? ord
				: _Utils_cmp(x.c, y.c);
	}

	// traverse conses until end of a list or a mismatch
	for (; x.b && y.b && !(ord = _Utils_cmp(x.a, y.a)); x = x.b, y = y.b) {} // WHILE_CONSES
	return ord || (x.b ? /*GT*/ 1 : y.b ? /*LT*/ -1 : /*EQ*/ 0);
}

var _Utils_lt = F2(function(a, b) { return _Utils_cmp(a, b) < 0; });
var _Utils_le = F2(function(a, b) { return _Utils_cmp(a, b) < 1; });
var _Utils_gt = F2(function(a, b) { return _Utils_cmp(a, b) > 0; });
var _Utils_ge = F2(function(a, b) { return _Utils_cmp(a, b) >= 0; });

var _Utils_compare = F2(function(x, y)
{
	var n = _Utils_cmp(x, y);
	return n < 0 ? $elm$core$Basics$LT : n ? $elm$core$Basics$GT : $elm$core$Basics$EQ;
});


// COMMON VALUES

var _Utils_Tuple0 = 0;
var _Utils_Tuple0_UNUSED = { $: '#0' };

function _Utils_Tuple2(a, b) { return { a: a, b: b }; }
function _Utils_Tuple2_UNUSED(a, b) { return { $: '#2', a: a, b: b }; }

function _Utils_Tuple3(a, b, c) { return { a: a, b: b, c: c }; }
function _Utils_Tuple3_UNUSED(a, b, c) { return { $: '#3', a: a, b: b, c: c }; }

function _Utils_chr(c) { return c; }
function _Utils_chr_UNUSED(c) { return new String(c); }


// RECORDS

function _Utils_update(oldRecord, updatedFields)
{
	var newRecord = {};

	for (var key in oldRecord)
	{
		newRecord[key] = oldRecord[key];
	}

	for (var key in updatedFields)
	{
		newRecord[key] = updatedFields[key];
	}

	return newRecord;
}


// APPEND

var _Utils_append = F2(_Utils_ap);

function _Utils_ap(xs, ys)
{
	// append Strings
	if (typeof xs === 'string')
	{
		return xs + ys;
	}

	// append Lists
	if (!xs.b)
	{
		return ys;
	}
	var root = _List_Cons(xs.a, ys);
	xs = xs.b
	for (var curr = root; xs.b; xs = xs.b) // WHILE_CONS
	{
		curr = curr.b = _List_Cons(xs.a, ys);
	}
	return root;
}



var _List_Nil = { $: 0 };
var _List_Nil_UNUSED = { $: '[]' };

function _List_Cons(hd, tl) { return { $: 1, a: hd, b: tl }; }
function _List_Cons_UNUSED(hd, tl) { return { $: '::', a: hd, b: tl }; }


var _List_cons = F2(_List_Cons);

function _List_fromArray(arr)
{
	var out = _List_Nil;
	for (var i = arr.length; i--; )
	{
		out = _List_Cons(arr[i], out);
	}
	return out;
}

function _List_toArray(xs)
{
	for (var out = []; xs.b; xs = xs.b) // WHILE_CONS
	{
		out.push(xs.a);
	}
	return out;
}

var _List_map2 = F3(function(f, xs, ys)
{
	for (var arr = []; xs.b && ys.b; xs = xs.b, ys = ys.b) // WHILE_CONSES
	{
		arr.push(A2(f, xs.a, ys.a));
	}
	return _List_fromArray(arr);
});

var _List_map3 = F4(function(f, xs, ys, zs)
{
	for (var arr = []; xs.b && ys.b && zs.b; xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A3(f, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map4 = F5(function(f, ws, xs, ys, zs)
{
	for (var arr = []; ws.b && xs.b && ys.b && zs.b; ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A4(f, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_map5 = F6(function(f, vs, ws, xs, ys, zs)
{
	for (var arr = []; vs.b && ws.b && xs.b && ys.b && zs.b; vs = vs.b, ws = ws.b, xs = xs.b, ys = ys.b, zs = zs.b) // WHILE_CONSES
	{
		arr.push(A5(f, vs.a, ws.a, xs.a, ys.a, zs.a));
	}
	return _List_fromArray(arr);
});

var _List_sortBy = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		return _Utils_cmp(f(a), f(b));
	}));
});

var _List_sortWith = F2(function(f, xs)
{
	return _List_fromArray(_List_toArray(xs).sort(function(a, b) {
		var ord = A2(f, a, b);
		return ord === $elm$core$Basics$EQ ? 0 : ord === $elm$core$Basics$LT ? -1 : 1;
	}));
});



var _JsArray_empty = [];

function _JsArray_singleton(value)
{
    return [value];
}

function _JsArray_length(array)
{
    return array.length;
}

var _JsArray_initialize = F3(function(size, offset, func)
{
    var result = new Array(size);

    for (var i = 0; i < size; i++)
    {
        result[i] = func(offset + i);
    }

    return result;
});

var _JsArray_initializeFromList = F2(function (max, ls)
{
    var result = new Array(max);

    for (var i = 0; i < max && ls.b; i++)
    {
        result[i] = ls.a;
        ls = ls.b;
    }

    result.length = i;
    return _Utils_Tuple2(result, ls);
});

var _JsArray_unsafeGet = F2(function(index, array)
{
    return array[index];
});

var _JsArray_unsafeSet = F3(function(index, value, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[index] = value;
    return result;
});

var _JsArray_push = F2(function(value, array)
{
    var length = array.length;
    var result = new Array(length + 1);

    for (var i = 0; i < length; i++)
    {
        result[i] = array[i];
    }

    result[length] = value;
    return result;
});

var _JsArray_foldl = F3(function(func, acc, array)
{
    var length = array.length;

    for (var i = 0; i < length; i++)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_foldr = F3(function(func, acc, array)
{
    for (var i = array.length - 1; i >= 0; i--)
    {
        acc = A2(func, array[i], acc);
    }

    return acc;
});

var _JsArray_map = F2(function(func, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = func(array[i]);
    }

    return result;
});

var _JsArray_indexedMap = F3(function(func, offset, array)
{
    var length = array.length;
    var result = new Array(length);

    for (var i = 0; i < length; i++)
    {
        result[i] = A2(func, offset + i, array[i]);
    }

    return result;
});

var _JsArray_slice = F3(function(from, to, array)
{
    return array.slice(from, to);
});

var _JsArray_appendN = F3(function(n, dest, source)
{
    var destLen = dest.length;
    var itemsToCopy = n - destLen;

    if (itemsToCopy > source.length)
    {
        itemsToCopy = source.length;
    }

    var size = destLen + itemsToCopy;
    var result = new Array(size);

    for (var i = 0; i < destLen; i++)
    {
        result[i] = dest[i];
    }

    for (var i = 0; i < itemsToCopy; i++)
    {
        result[i + destLen] = source[i];
    }

    return result;
});



// LOG

var _Debug_log = F2(function(tag, value)
{
	return value;
});

var _Debug_log_UNUSED = F2(function(tag, value)
{
	console.log(tag + ': ' + _Debug_toString(value));
	return value;
});


// TODOS

function _Debug_todo(moduleName, region)
{
	return function(message) {
		_Debug_crash(8, moduleName, region, message);
	};
}

function _Debug_todoCase(moduleName, region, value)
{
	return function(message) {
		_Debug_crash(9, moduleName, region, value, message);
	};
}


// TO STRING

function _Debug_toString(value)
{
	return '<internals>';
}

function _Debug_toString_UNUSED(value)
{
	return _Debug_toAnsiString(false, value);
}

function _Debug_toAnsiString(ansi, value)
{
	if (typeof value === 'function')
	{
		return _Debug_internalColor(ansi, '<function>');
	}

	if (typeof value === 'boolean')
	{
		return _Debug_ctorColor(ansi, value ? 'True' : 'False');
	}

	if (typeof value === 'number')
	{
		return _Debug_numberColor(ansi, value + '');
	}

	if (value instanceof String)
	{
		return _Debug_charColor(ansi, "'" + _Debug_addSlashes(value, true) + "'");
	}

	if (typeof value === 'string')
	{
		return _Debug_stringColor(ansi, '"' + _Debug_addSlashes(value, false) + '"');
	}

	if (typeof value === 'object' && '$' in value)
	{
		var tag = value.$;

		if (typeof tag === 'number')
		{
			return _Debug_internalColor(ansi, '<internals>');
		}

		if (tag[0] === '#')
		{
			var output = [];
			for (var k in value)
			{
				if (k === '$') continue;
				output.push(_Debug_toAnsiString(ansi, value[k]));
			}
			return '(' + output.join(',') + ')';
		}

		if (tag === 'Set_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Set')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Set$toList(value));
		}

		if (tag === 'RBNode_elm_builtin' || tag === 'RBEmpty_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Dict')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Dict$toList(value));
		}

		if (tag === 'Array_elm_builtin')
		{
			return _Debug_ctorColor(ansi, 'Array')
				+ _Debug_fadeColor(ansi, '.fromList') + ' '
				+ _Debug_toAnsiString(ansi, $elm$core$Array$toList(value));
		}

		if (tag === '::' || tag === '[]')
		{
			var output = '[';

			value.b && (output += _Debug_toAnsiString(ansi, value.a), value = value.b)

			for (; value.b; value = value.b) // WHILE_CONS
			{
				output += ',' + _Debug_toAnsiString(ansi, value.a);
			}
			return output + ']';
		}

		var output = '';
		for (var i in value)
		{
			if (i === '$') continue;
			var str = _Debug_toAnsiString(ansi, value[i]);
			var c0 = str[0];
			var parenless = c0 === '{' || c0 === '(' || c0 === '[' || c0 === '<' || c0 === '"' || str.indexOf(' ') < 0;
			output += ' ' + (parenless ? str : '(' + str + ')');
		}
		return _Debug_ctorColor(ansi, tag) + output;
	}

	if (typeof DataView === 'function' && value instanceof DataView)
	{
		return _Debug_stringColor(ansi, '<' + value.byteLength + ' bytes>');
	}

	if (typeof File !== 'undefined' && value instanceof File)
	{
		return _Debug_internalColor(ansi, '<' + value.name + '>');
	}

	if (typeof value === 'object')
	{
		var output = [];
		for (var key in value)
		{
			var field = key[0] === '_' ? key.slice(1) : key;
			output.push(_Debug_fadeColor(ansi, field) + ' = ' + _Debug_toAnsiString(ansi, value[key]));
		}
		if (output.length === 0)
		{
			return '{}';
		}
		return '{ ' + output.join(', ') + ' }';
	}

	return _Debug_internalColor(ansi, '<internals>');
}

function _Debug_addSlashes(str, isChar)
{
	var s = str
		.replace(/\\/g, '\\\\')
		.replace(/\n/g, '\\n')
		.replace(/\t/g, '\\t')
		.replace(/\r/g, '\\r')
		.replace(/\v/g, '\\v')
		.replace(/\0/g, '\\0');

	if (isChar)
	{
		return s.replace(/\'/g, '\\\'');
	}
	else
	{
		return s.replace(/\"/g, '\\"');
	}
}

function _Debug_ctorColor(ansi, string)
{
	return ansi ? '\x1b[96m' + string + '\x1b[0m' : string;
}

function _Debug_numberColor(ansi, string)
{
	return ansi ? '\x1b[95m' + string + '\x1b[0m' : string;
}

function _Debug_stringColor(ansi, string)
{
	return ansi ? '\x1b[93m' + string + '\x1b[0m' : string;
}

function _Debug_charColor(ansi, string)
{
	return ansi ? '\x1b[92m' + string + '\x1b[0m' : string;
}

function _Debug_fadeColor(ansi, string)
{
	return ansi ? '\x1b[37m' + string + '\x1b[0m' : string;
}

function _Debug_internalColor(ansi, string)
{
	return ansi ? '\x1b[36m' + string + '\x1b[0m' : string;
}

function _Debug_toHexDigit(n)
{
	return String.fromCharCode(n < 10 ? 48 + n : 55 + n);
}


// CRASH


function _Debug_crash(identifier)
{
	throw new Error('https://github.com/elm/core/blob/1.0.0/hints/' + identifier + '.md');
}


function _Debug_crash_UNUSED(identifier, fact1, fact2, fact3, fact4)
{
	switch(identifier)
	{
		case 0:
			throw new Error('What node should I take over? In JavaScript I need something like:\n\n    Elm.Main.init({\n        node: document.getElementById("elm-node")\n    })\n\nYou need to do this with any Browser.sandbox or Browser.element program.');

		case 1:
			throw new Error('Browser.application programs cannot handle URLs like this:\n\n    ' + document.location.href + '\n\nWhat is the root? The root of your file system? Try looking at this program with `elm reactor` or some other server.');

		case 2:
			var jsonErrorString = fact1;
			throw new Error('Problem with the flags given to your Elm program on initialization.\n\n' + jsonErrorString);

		case 3:
			var portName = fact1;
			throw new Error('There can only be one port named `' + portName + '`, but your program has multiple.');

		case 4:
			var portName = fact1;
			var problem = fact2;
			throw new Error('Trying to send an unexpected type of value through port `' + portName + '`:\n' + problem);

		case 5:
			throw new Error('Trying to use `(==)` on functions.\nThere is no way to know if functions are "the same" in the Elm sense.\nRead more about this at https://package.elm-lang.org/packages/elm/core/latest/Basics#== which describes why it is this way and what the better version will look like.');

		case 6:
			var moduleName = fact1;
			throw new Error('Your page is loading multiple Elm scripts with a module named ' + moduleName + '. Maybe a duplicate script is getting loaded accidentally? If not, rename one of them so I know which is which!');

		case 8:
			var moduleName = fact1;
			var region = fact2;
			var message = fact3;
			throw new Error('TODO in module `' + moduleName + '` ' + _Debug_regionToString(region) + '\n\n' + message);

		case 9:
			var moduleName = fact1;
			var region = fact2;
			var value = fact3;
			var message = fact4;
			throw new Error(
				'TODO in module `' + moduleName + '` from the `case` expression '
				+ _Debug_regionToString(region) + '\n\nIt received the following value:\n\n    '
				+ _Debug_toString(value).replace('\n', '\n    ')
				+ '\n\nBut the branch that handles it says:\n\n    ' + message.replace('\n', '\n    ')
			);

		case 10:
			throw new Error('Bug in https://github.com/elm/virtual-dom/issues');

		case 11:
			throw new Error('Cannot perform mod 0. Division by zero error.');
	}
}

function _Debug_regionToString(region)
{
	if (region.aS.ag === region.bn.ag)
	{
		return 'on line ' + region.aS.ag;
	}
	return 'on lines ' + region.aS.ag + ' through ' + region.bn.ag;
}



// MATH

var _Basics_add = F2(function(a, b) { return a + b; });
var _Basics_sub = F2(function(a, b) { return a - b; });
var _Basics_mul = F2(function(a, b) { return a * b; });
var _Basics_fdiv = F2(function(a, b) { return a / b; });
var _Basics_idiv = F2(function(a, b) { return (a / b) | 0; });
var _Basics_pow = F2(Math.pow);

var _Basics_remainderBy = F2(function(b, a) { return a % b; });

// https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/divmodnote-letter.pdf
var _Basics_modBy = F2(function(modulus, x)
{
	var answer = x % modulus;
	return modulus === 0
		? _Debug_crash(11)
		:
	((answer > 0 && modulus < 0) || (answer < 0 && modulus > 0))
		? answer + modulus
		: answer;
});


// TRIGONOMETRY

var _Basics_pi = Math.PI;
var _Basics_e = Math.E;
var _Basics_cos = Math.cos;
var _Basics_sin = Math.sin;
var _Basics_tan = Math.tan;
var _Basics_acos = Math.acos;
var _Basics_asin = Math.asin;
var _Basics_atan = Math.atan;
var _Basics_atan2 = F2(Math.atan2);


// MORE MATH

function _Basics_toFloat(x) { return x; }
function _Basics_truncate(n) { return n | 0; }
function _Basics_isInfinite(n) { return n === Infinity || n === -Infinity; }

var _Basics_ceiling = Math.ceil;
var _Basics_floor = Math.floor;
var _Basics_round = Math.round;
var _Basics_sqrt = Math.sqrt;
var _Basics_log = Math.log;
var _Basics_isNaN = isNaN;


// BOOLEANS

function _Basics_not(bool) { return !bool; }
var _Basics_and = F2(function(a, b) { return a && b; });
var _Basics_or  = F2(function(a, b) { return a || b; });
var _Basics_xor = F2(function(a, b) { return a !== b; });



var _String_cons = F2(function(chr, str)
{
	return chr + str;
});

function _String_uncons(string)
{
	var word = string.charCodeAt(0);
	return !isNaN(word)
		? $elm$core$Maybe$Just(
			0xD800 <= word && word <= 0xDBFF
				? _Utils_Tuple2(_Utils_chr(string[0] + string[1]), string.slice(2))
				: _Utils_Tuple2(_Utils_chr(string[0]), string.slice(1))
		)
		: $elm$core$Maybe$Nothing;
}

var _String_append = F2(function(a, b)
{
	return a + b;
});

function _String_length(str)
{
	return str.length;
}

var _String_map = F2(function(func, string)
{
	var len = string.length;
	var array = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = string.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			array[i] = func(_Utils_chr(string[i] + string[i+1]));
			i += 2;
			continue;
		}
		array[i] = func(_Utils_chr(string[i]));
		i++;
	}
	return array.join('');
});

var _String_filter = F2(function(isGood, str)
{
	var arr = [];
	var len = str.length;
	var i = 0;
	while (i < len)
	{
		var char = str[i];
		var word = str.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += str[i];
			i++;
		}

		if (isGood(_Utils_chr(char)))
		{
			arr.push(char);
		}
	}
	return arr.join('');
});

function _String_reverse(str)
{
	var len = str.length;
	var arr = new Array(len);
	var i = 0;
	while (i < len)
	{
		var word = str.charCodeAt(i);
		if (0xD800 <= word && word <= 0xDBFF)
		{
			arr[len - i] = str[i + 1];
			i++;
			arr[len - i] = str[i - 1];
			i++;
		}
		else
		{
			arr[len - i] = str[i];
			i++;
		}
	}
	return arr.join('');
}

var _String_foldl = F3(function(func, state, string)
{
	var len = string.length;
	var i = 0;
	while (i < len)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		i++;
		if (0xD800 <= word && word <= 0xDBFF)
		{
			char += string[i];
			i++;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_foldr = F3(function(func, state, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		state = A2(func, _Utils_chr(char), state);
	}
	return state;
});

var _String_split = F2(function(sep, str)
{
	return str.split(sep);
});

var _String_join = F2(function(sep, strs)
{
	return strs.join(sep);
});

var _String_slice = F3(function(start, end, str) {
	return str.slice(start, end);
});

function _String_trim(str)
{
	return str.trim();
}

function _String_trimLeft(str)
{
	return str.replace(/^\s+/, '');
}

function _String_trimRight(str)
{
	return str.replace(/\s+$/, '');
}

function _String_words(str)
{
	return _List_fromArray(str.trim().split(/\s+/g));
}

function _String_lines(str)
{
	return _List_fromArray(str.split(/\r\n|\r|\n/g));
}

function _String_toUpper(str)
{
	return str.toUpperCase();
}

function _String_toLower(str)
{
	return str.toLowerCase();
}

var _String_any = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (isGood(_Utils_chr(char)))
		{
			return true;
		}
	}
	return false;
});

var _String_all = F2(function(isGood, string)
{
	var i = string.length;
	while (i--)
	{
		var char = string[i];
		var word = string.charCodeAt(i);
		if (0xDC00 <= word && word <= 0xDFFF)
		{
			i--;
			char = string[i] + char;
		}
		if (!isGood(_Utils_chr(char)))
		{
			return false;
		}
	}
	return true;
});

var _String_contains = F2(function(sub, str)
{
	return str.indexOf(sub) > -1;
});

var _String_startsWith = F2(function(sub, str)
{
	return str.indexOf(sub) === 0;
});

var _String_endsWith = F2(function(sub, str)
{
	return str.length >= sub.length &&
		str.lastIndexOf(sub) === str.length - sub.length;
});

var _String_indexes = F2(function(sub, str)
{
	var subLen = sub.length;

	if (subLen < 1)
	{
		return _List_Nil;
	}

	var i = 0;
	var is = [];

	while ((i = str.indexOf(sub, i)) > -1)
	{
		is.push(i);
		i = i + subLen;
	}

	return _List_fromArray(is);
});


// TO STRING

function _String_fromNumber(number)
{
	return number + '';
}


// INT CONVERSIONS

function _String_toInt(str)
{
	var total = 0;
	var code0 = str.charCodeAt(0);
	var start = code0 == 0x2B /* + */ || code0 == 0x2D /* - */ ? 1 : 0;

	for (var i = start; i < str.length; ++i)
	{
		var code = str.charCodeAt(i);
		if (code < 0x30 || 0x39 < code)
		{
			return $elm$core$Maybe$Nothing;
		}
		total = 10 * total + code - 0x30;
	}

	return i == start
		? $elm$core$Maybe$Nothing
		: $elm$core$Maybe$Just(code0 == 0x2D ? -total : total);
}


// FLOAT CONVERSIONS

function _String_toFloat(s)
{
	// check if it is a hex, octal, or binary number
	if (s.length === 0 || /[\sxbo]/.test(s))
	{
		return $elm$core$Maybe$Nothing;
	}
	var n = +s;
	// faster isNaN check
	return n === n ? $elm$core$Maybe$Just(n) : $elm$core$Maybe$Nothing;
}

function _String_fromList(chars)
{
	return _List_toArray(chars).join('');
}




function _Char_toCode(char)
{
	var code = char.charCodeAt(0);
	if (0xD800 <= code && code <= 0xDBFF)
	{
		return (code - 0xD800) * 0x400 + char.charCodeAt(1) - 0xDC00 + 0x10000
	}
	return code;
}

function _Char_fromCode(code)
{
	return _Utils_chr(
		(code < 0 || 0x10FFFF < code)
			? '\uFFFD'
			:
		(code <= 0xFFFF)
			? String.fromCharCode(code)
			:
		(code -= 0x10000,
			String.fromCharCode(Math.floor(code / 0x400) + 0xD800, code % 0x400 + 0xDC00)
		)
	);
}

function _Char_toUpper(char)
{
	return _Utils_chr(char.toUpperCase());
}

function _Char_toLower(char)
{
	return _Utils_chr(char.toLowerCase());
}

function _Char_toLocaleUpper(char)
{
	return _Utils_chr(char.toLocaleUpperCase());
}

function _Char_toLocaleLower(char)
{
	return _Utils_chr(char.toLocaleLowerCase());
}



/**_UNUSED/
function _Json_errorToString(error)
{
	return $elm$json$Json$Decode$errorToString(error);
}
//*/


// CORE DECODERS

function _Json_succeed(msg)
{
	return {
		$: 0,
		a: msg
	};
}

function _Json_fail(msg)
{
	return {
		$: 1,
		a: msg
	};
}

function _Json_decodePrim(decoder)
{
	return { $: 2, b: decoder };
}

var _Json_decodeInt = _Json_decodePrim(function(value) {
	return (typeof value !== 'number')
		? _Json_expecting('an INT', value)
		:
	(-2147483647 < value && value < 2147483647 && (value | 0) === value)
		? $elm$core$Result$Ok(value)
		:
	(isFinite(value) && !(value % 1))
		? $elm$core$Result$Ok(value)
		: _Json_expecting('an INT', value);
});

var _Json_decodeBool = _Json_decodePrim(function(value) {
	return (typeof value === 'boolean')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a BOOL', value);
});

var _Json_decodeFloat = _Json_decodePrim(function(value) {
	return (typeof value === 'number')
		? $elm$core$Result$Ok(value)
		: _Json_expecting('a FLOAT', value);
});

var _Json_decodeValue = _Json_decodePrim(function(value) {
	return $elm$core$Result$Ok(_Json_wrap(value));
});

var _Json_decodeString = _Json_decodePrim(function(value) {
	return (typeof value === 'string')
		? $elm$core$Result$Ok(value)
		: (value instanceof String)
			? $elm$core$Result$Ok(value + '')
			: _Json_expecting('a STRING', value);
});

function _Json_decodeList(decoder) { return { $: 3, b: decoder }; }
function _Json_decodeArray(decoder) { return { $: 4, b: decoder }; }

function _Json_decodeNull(value) { return { $: 5, c: value }; }

var _Json_decodeField = F2(function(field, decoder)
{
	return {
		$: 6,
		d: field,
		b: decoder
	};
});

var _Json_decodeIndex = F2(function(index, decoder)
{
	return {
		$: 7,
		e: index,
		b: decoder
	};
});

function _Json_decodeKeyValuePairs(decoder)
{
	return {
		$: 8,
		b: decoder
	};
}

function _Json_mapMany(f, decoders)
{
	return {
		$: 9,
		f: f,
		g: decoders
	};
}

var _Json_andThen = F2(function(callback, decoder)
{
	return {
		$: 10,
		b: decoder,
		h: callback
	};
});

function _Json_oneOf(decoders)
{
	return {
		$: 11,
		g: decoders
	};
}


// DECODING OBJECTS

var _Json_map1 = F2(function(f, d1)
{
	return _Json_mapMany(f, [d1]);
});

var _Json_map2 = F3(function(f, d1, d2)
{
	return _Json_mapMany(f, [d1, d2]);
});

var _Json_map3 = F4(function(f, d1, d2, d3)
{
	return _Json_mapMany(f, [d1, d2, d3]);
});

var _Json_map4 = F5(function(f, d1, d2, d3, d4)
{
	return _Json_mapMany(f, [d1, d2, d3, d4]);
});

var _Json_map5 = F6(function(f, d1, d2, d3, d4, d5)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5]);
});

var _Json_map6 = F7(function(f, d1, d2, d3, d4, d5, d6)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6]);
});

var _Json_map7 = F8(function(f, d1, d2, d3, d4, d5, d6, d7)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7]);
});

var _Json_map8 = F9(function(f, d1, d2, d3, d4, d5, d6, d7, d8)
{
	return _Json_mapMany(f, [d1, d2, d3, d4, d5, d6, d7, d8]);
});


// DECODE

var _Json_runOnString = F2(function(decoder, string)
{
	try
	{
		var value = JSON.parse(string);
		return _Json_runHelp(decoder, value);
	}
	catch (e)
	{
		return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'This is not valid JSON! ' + e.message, _Json_wrap(string)));
	}
});

var _Json_run = F2(function(decoder, value)
{
	return _Json_runHelp(decoder, _Json_unwrap(value));
});

function _Json_runHelp(decoder, value)
{
	switch (decoder.$)
	{
		case 2:
			return decoder.b(value);

		case 5:
			return (value === null)
				? $elm$core$Result$Ok(decoder.c)
				: _Json_expecting('null', value);

		case 3:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('a LIST', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _List_fromArray);

		case 4:
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			return _Json_runArrayDecoder(decoder.b, value, _Json_toElmArray);

		case 6:
			var field = decoder.d;
			if (typeof value !== 'object' || value === null || !(field in value))
			{
				return _Json_expecting('an OBJECT with a field named `' + field + '`', value);
			}
			var result = _Json_runHelp(decoder.b, value[field]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, field, result.a));

		case 7:
			var index = decoder.e;
			if (!_Json_isArray(value))
			{
				return _Json_expecting('an ARRAY', value);
			}
			if (index >= value.length)
			{
				return _Json_expecting('a LONGER array. Need index ' + index + ' but only see ' + value.length + ' entries', value);
			}
			var result = _Json_runHelp(decoder.b, value[index]);
			return ($elm$core$Result$isOk(result)) ? result : $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, index, result.a));

		case 8:
			if (typeof value !== 'object' || value === null || _Json_isArray(value))
			{
				return _Json_expecting('an OBJECT', value);
			}

			var keyValuePairs = _List_Nil;
			// TODO test perf of Object.keys and switch when support is good enough
			for (var key in value)
			{
				if (Object.prototype.hasOwnProperty.call(value, key))
				{
					var result = _Json_runHelp(decoder.b, value[key]);
					if (!$elm$core$Result$isOk(result))
					{
						return $elm$core$Result$Err(A2($elm$json$Json$Decode$Field, key, result.a));
					}
					keyValuePairs = _List_Cons(_Utils_Tuple2(key, result.a), keyValuePairs);
				}
			}
			return $elm$core$Result$Ok($elm$core$List$reverse(keyValuePairs));

		case 9:
			var answer = decoder.f;
			var decoders = decoder.g;
			for (var i = 0; i < decoders.length; i++)
			{
				var result = _Json_runHelp(decoders[i], value);
				if (!$elm$core$Result$isOk(result))
				{
					return result;
				}
				answer = answer(result.a);
			}
			return $elm$core$Result$Ok(answer);

		case 10:
			var result = _Json_runHelp(decoder.b, value);
			return (!$elm$core$Result$isOk(result))
				? result
				: _Json_runHelp(decoder.h(result.a), value);

		case 11:
			var errors = _List_Nil;
			for (var temp = decoder.g; temp.b; temp = temp.b) // WHILE_CONS
			{
				var result = _Json_runHelp(temp.a, value);
				if ($elm$core$Result$isOk(result))
				{
					return result;
				}
				errors = _List_Cons(result.a, errors);
			}
			return $elm$core$Result$Err($elm$json$Json$Decode$OneOf($elm$core$List$reverse(errors)));

		case 1:
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, decoder.a, _Json_wrap(value)));

		case 0:
			return $elm$core$Result$Ok(decoder.a);
	}
}

function _Json_runArrayDecoder(decoder, value, toElmValue)
{
	var len = value.length;
	var array = new Array(len);
	for (var i = 0; i < len; i++)
	{
		var result = _Json_runHelp(decoder, value[i]);
		if (!$elm$core$Result$isOk(result))
		{
			return $elm$core$Result$Err(A2($elm$json$Json$Decode$Index, i, result.a));
		}
		array[i] = result.a;
	}
	return $elm$core$Result$Ok(toElmValue(array));
}

function _Json_isArray(value)
{
	return Array.isArray(value) || (typeof FileList !== 'undefined' && value instanceof FileList);
}

function _Json_toElmArray(array)
{
	return A2($elm$core$Array$initialize, array.length, function(i) { return array[i]; });
}

function _Json_expecting(type, value)
{
	return $elm$core$Result$Err(A2($elm$json$Json$Decode$Failure, 'Expecting ' + type, _Json_wrap(value)));
}


// EQUALITY

function _Json_equality(x, y)
{
	if (x === y)
	{
		return true;
	}

	if (x.$ !== y.$)
	{
		return false;
	}

	switch (x.$)
	{
		case 0:
		case 1:
			return x.a === y.a;

		case 2:
			return x.b === y.b;

		case 5:
			return x.c === y.c;

		case 3:
		case 4:
		case 8:
			return _Json_equality(x.b, y.b);

		case 6:
			return x.d === y.d && _Json_equality(x.b, y.b);

		case 7:
			return x.e === y.e && _Json_equality(x.b, y.b);

		case 9:
			return x.f === y.f && _Json_listEquality(x.g, y.g);

		case 10:
			return x.h === y.h && _Json_equality(x.b, y.b);

		case 11:
			return _Json_listEquality(x.g, y.g);
	}
}

function _Json_listEquality(aDecoders, bDecoders)
{
	var len = aDecoders.length;
	if (len !== bDecoders.length)
	{
		return false;
	}
	for (var i = 0; i < len; i++)
	{
		if (!_Json_equality(aDecoders[i], bDecoders[i]))
		{
			return false;
		}
	}
	return true;
}


// ENCODE

var _Json_encode = F2(function(indentLevel, value)
{
	return JSON.stringify(_Json_unwrap(value), null, indentLevel) + '';
});

function _Json_wrap_UNUSED(value) { return { $: 0, a: value }; }
function _Json_unwrap_UNUSED(value) { return value.a; }

function _Json_wrap(value) { return value; }
function _Json_unwrap(value) { return value; }

function _Json_emptyArray() { return []; }
function _Json_emptyObject() { return {}; }

var _Json_addField = F3(function(key, value, object)
{
	var unwrapped = _Json_unwrap(value);
	if (!(key === 'toJSON' && typeof unwrapped === 'function'))
	{
		object[key] = unwrapped;
	}
	return object;
});

function _Json_addEntry(func)
{
	return F2(function(entry, array)
	{
		array.push(_Json_unwrap(func(entry)));
		return array;
	});
}

var _Json_encodeNull = _Json_wrap(null);



// TASKS

function _Scheduler_succeed(value)
{
	return {
		$: 0,
		a: value
	};
}

function _Scheduler_fail(error)
{
	return {
		$: 1,
		a: error
	};
}

function _Scheduler_binding(callback)
{
	return {
		$: 2,
		b: callback,
		c: null
	};
}

var _Scheduler_andThen = F2(function(callback, task)
{
	return {
		$: 3,
		b: callback,
		d: task
	};
});

var _Scheduler_onError = F2(function(callback, task)
{
	return {
		$: 4,
		b: callback,
		d: task
	};
});

function _Scheduler_receive(callback)
{
	return {
		$: 5,
		b: callback
	};
}


// PROCESSES

var _Scheduler_guid = 0;

function _Scheduler_rawSpawn(task)
{
	var proc = {
		$: 0,
		e: _Scheduler_guid++,
		f: task,
		g: null,
		h: []
	};

	_Scheduler_enqueue(proc);

	return proc;
}

function _Scheduler_spawn(task)
{
	return _Scheduler_binding(function(callback) {
		callback(_Scheduler_succeed(_Scheduler_rawSpawn(task)));
	});
}

function _Scheduler_rawSend(proc, msg)
{
	proc.h.push(msg);
	_Scheduler_enqueue(proc);
}

var _Scheduler_send = F2(function(proc, msg)
{
	return _Scheduler_binding(function(callback) {
		_Scheduler_rawSend(proc, msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});

function _Scheduler_kill(proc)
{
	return _Scheduler_binding(function(callback) {
		var task = proc.f;
		if (task.$ === 2 && task.c)
		{
			task.c();
		}

		proc.f = null;

		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
}


/* STEP PROCESSES

type alias Process =
  { $ : tag
  , id : unique_id
  , root : Task
  , stack : null | { $: SUCCEED | FAIL, a: callback, b: stack }
  , mailbox : [msg]
  }

*/


var _Scheduler_working = false;
var _Scheduler_queue = [];


function _Scheduler_enqueue(proc)
{
	_Scheduler_queue.push(proc);
	if (_Scheduler_working)
	{
		return;
	}
	_Scheduler_working = true;
	while (proc = _Scheduler_queue.shift())
	{
		_Scheduler_step(proc);
	}
	_Scheduler_working = false;
}


function _Scheduler_step(proc)
{
	while (proc.f)
	{
		var rootTag = proc.f.$;
		if (rootTag === 0 || rootTag === 1)
		{
			while (proc.g && proc.g.$ !== rootTag)
			{
				proc.g = proc.g.i;
			}
			if (!proc.g)
			{
				return;
			}
			proc.f = proc.g.b(proc.f.a);
			proc.g = proc.g.i;
		}
		else if (rootTag === 2)
		{
			proc.f.c = proc.f.b(function(newRoot) {
				proc.f = newRoot;
				_Scheduler_enqueue(proc);
			});
			return;
		}
		else if (rootTag === 5)
		{
			if (proc.h.length === 0)
			{
				return;
			}
			proc.f = proc.f.b(proc.h.shift());
		}
		else // if (rootTag === 3 || rootTag === 4)
		{
			proc.g = {
				$: rootTag === 3 ? 0 : 1,
				b: proc.f.b,
				i: proc.g
			};
			proc.f = proc.f.d;
		}
	}
}



function _Process_sleep(time)
{
	return _Scheduler_binding(function(callback) {
		var id = setTimeout(function() {
			callback(_Scheduler_succeed(_Utils_Tuple0));
		}, time);

		return function() { clearTimeout(id); };
	});
}




// PROGRAMS


var _Platform_worker = F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.eb,
		impl.fL,
		impl.fy,
		function() { return function() {} }
	);
});



// INITIALIZE A PROGRAM


function _Platform_initialize(flagDecoder, args, init, update, subscriptions, stepperBuilder)
{
	var result = A2(_Json_run, flagDecoder, _Json_wrap(args ? args['flags'] : undefined));
	$elm$core$Result$isOk(result) || _Debug_crash(2 /**_UNUSED/, _Json_errorToString(result.a) /**/);
	var managers = {};
	var initPair = init(result.a);
	var model = initPair.a;
	var stepper = stepperBuilder(sendToApp, model);
	var ports = _Platform_setupEffects(managers, sendToApp);

	function sendToApp(msg, viewMetadata)
	{
		var pair = A2(update, msg, model);
		stepper(model = pair.a, viewMetadata);
		_Platform_enqueueEffects(managers, pair.b, subscriptions(model));
	}

	_Platform_enqueueEffects(managers, initPair.b, subscriptions(model));

	return ports ? { ports: ports } : {};
}



// TRACK PRELOADS
//
// This is used by code in elm/browser and elm/http
// to register any HTTP requests that are triggered by init.
//


var _Platform_preload;


function _Platform_registerPreload(url)
{
	_Platform_preload.add(url);
}



// EFFECT MANAGERS


var _Platform_effectManagers = {};


function _Platform_setupEffects(managers, sendToApp)
{
	var ports;

	// setup all necessary effect managers
	for (var key in _Platform_effectManagers)
	{
		var manager = _Platform_effectManagers[key];

		if (manager.a)
		{
			ports = ports || {};
			ports[key] = manager.a(key, sendToApp);
		}

		managers[key] = _Platform_instantiateManager(manager, sendToApp);
	}

	return ports;
}


function _Platform_createManager(init, onEffects, onSelfMsg, cmdMap, subMap)
{
	return {
		b: init,
		c: onEffects,
		d: onSelfMsg,
		e: cmdMap,
		f: subMap
	};
}


function _Platform_instantiateManager(info, sendToApp)
{
	var router = {
		g: sendToApp,
		h: undefined
	};

	var onEffects = info.c;
	var onSelfMsg = info.d;
	var cmdMap = info.e;
	var subMap = info.f;

	function loop(state)
	{
		return A2(_Scheduler_andThen, loop, _Scheduler_receive(function(msg)
		{
			var value = msg.a;

			if (msg.$ === 0)
			{
				return A3(onSelfMsg, router, value, state);
			}

			return cmdMap && subMap
				? A4(onEffects, router, value.i, value.j, state)
				: A3(onEffects, router, cmdMap ? value.i : value.j, state);
		}));
	}

	return router.h = _Scheduler_rawSpawn(A2(_Scheduler_andThen, loop, info.b));
}



// ROUTING


var _Platform_sendToApp = F2(function(router, msg)
{
	return _Scheduler_binding(function(callback)
	{
		router.g(msg);
		callback(_Scheduler_succeed(_Utils_Tuple0));
	});
});


var _Platform_sendToSelf = F2(function(router, msg)
{
	return A2(_Scheduler_send, router.h, {
		$: 0,
		a: msg
	});
});



// BAGS


function _Platform_leaf(home)
{
	return function(value)
	{
		return {
			$: 1,
			k: home,
			l: value
		};
	};
}


function _Platform_batch(list)
{
	return {
		$: 2,
		m: list
	};
}


var _Platform_map = F2(function(tagger, bag)
{
	return {
		$: 3,
		n: tagger,
		o: bag
	}
});



// PIPE BAGS INTO EFFECT MANAGERS
//
// Effects must be queued!
//
// Say your init contains a synchronous command, like Time.now or Time.here
//
//   - This will produce a batch of effects (FX_1)
//   - The synchronous task triggers the subsequent `update` call
//   - This will produce a batch of effects (FX_2)
//
// If we just start dispatching FX_2, subscriptions from FX_2 can be processed
// before subscriptions from FX_1. No good! Earlier versions of this code had
// this problem, leading to these reports:
//
//   https://github.com/elm/core/issues/980
//   https://github.com/elm/core/pull/981
//   https://github.com/elm/compiler/issues/1776
//
// The queue is necessary to avoid ordering issues for synchronous commands.


// Why use true/false here? Why not just check the length of the queue?
// The goal is to detect "are we currently dispatching effects?" If we
// are, we need to bail and let the ongoing while loop handle things.
//
// Now say the queue has 1 element. When we dequeue the final element,
// the queue will be empty, but we are still actively dispatching effects.
// So you could get queue jumping in a really tricky category of cases.
//
var _Platform_effectsQueue = [];
var _Platform_effectsActive = false;


function _Platform_enqueueEffects(managers, cmdBag, subBag)
{
	_Platform_effectsQueue.push({ p: managers, q: cmdBag, r: subBag });

	if (_Platform_effectsActive) return;

	_Platform_effectsActive = true;
	for (var fx; fx = _Platform_effectsQueue.shift(); )
	{
		_Platform_dispatchEffects(fx.p, fx.q, fx.r);
	}
	_Platform_effectsActive = false;
}


function _Platform_dispatchEffects(managers, cmdBag, subBag)
{
	var effectsDict = {};
	_Platform_gatherEffects(true, cmdBag, effectsDict, null);
	_Platform_gatherEffects(false, subBag, effectsDict, null);

	for (var home in managers)
	{
		_Scheduler_rawSend(managers[home], {
			$: 'fx',
			a: effectsDict[home] || { i: _List_Nil, j: _List_Nil }
		});
	}
}


function _Platform_gatherEffects(isCmd, bag, effectsDict, taggers)
{
	switch (bag.$)
	{
		case 1:
			var home = bag.k;
			var effect = _Platform_toEffect(isCmd, home, taggers, bag.l);
			effectsDict[home] = _Platform_insert(isCmd, effect, effectsDict[home]);
			return;

		case 2:
			for (var list = bag.m; list.b; list = list.b) // WHILE_CONS
			{
				_Platform_gatherEffects(isCmd, list.a, effectsDict, taggers);
			}
			return;

		case 3:
			_Platform_gatherEffects(isCmd, bag.o, effectsDict, {
				s: bag.n,
				t: taggers
			});
			return;
	}
}


function _Platform_toEffect(isCmd, home, taggers, value)
{
	function applyTaggers(x)
	{
		for (var temp = taggers; temp; temp = temp.t)
		{
			x = temp.s(x);
		}
		return x;
	}

	var map = isCmd
		? _Platform_effectManagers[home].e
		: _Platform_effectManagers[home].f;

	return A2(map, applyTaggers, value)
}


function _Platform_insert(isCmd, newEffect, effects)
{
	effects = effects || { i: _List_Nil, j: _List_Nil };

	isCmd
		? (effects.i = _List_Cons(newEffect, effects.i))
		: (effects.j = _List_Cons(newEffect, effects.j));

	return effects;
}



// PORTS


function _Platform_checkPortName(name)
{
	if (_Platform_effectManagers[name])
	{
		_Debug_crash(3, name)
	}
}



// OUTGOING PORTS


function _Platform_outgoingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		e: _Platform_outgoingPortMap,
		u: converter,
		a: _Platform_setupOutgoingPort
	};
	return _Platform_leaf(name);
}


var _Platform_outgoingPortMap = F2(function(tagger, value) { return value; });


function _Platform_setupOutgoingPort(name)
{
	var subs = [];
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Process_sleep(0);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, cmdList, state)
	{
		for ( ; cmdList.b; cmdList = cmdList.b) // WHILE_CONS
		{
			// grab a separate reference to subs in case unsubscribe is called
			var currentSubs = subs;
			var value = _Json_unwrap(converter(cmdList.a));
			for (var i = 0; i < currentSubs.length; i++)
			{
				currentSubs[i](value);
			}
		}
		return init;
	});

	// PUBLIC API

	function subscribe(callback)
	{
		subs.push(callback);
	}

	function unsubscribe(callback)
	{
		// copy subs into a new array in case unsubscribe is called within a
		// subscribed callback
		subs = subs.slice();
		var index = subs.indexOf(callback);
		if (index >= 0)
		{
			subs.splice(index, 1);
		}
	}

	return {
		subscribe: subscribe,
		unsubscribe: unsubscribe
	};
}



// INCOMING PORTS


function _Platform_incomingPort(name, converter)
{
	_Platform_checkPortName(name);
	_Platform_effectManagers[name] = {
		f: _Platform_incomingPortMap,
		u: converter,
		a: _Platform_setupIncomingPort
	};
	return _Platform_leaf(name);
}


var _Platform_incomingPortMap = F2(function(tagger, finalTagger)
{
	return function(value)
	{
		return tagger(finalTagger(value));
	};
});


function _Platform_setupIncomingPort(name, sendToApp)
{
	var subs = _List_Nil;
	var converter = _Platform_effectManagers[name].u;

	// CREATE MANAGER

	var init = _Scheduler_succeed(null);

	_Platform_effectManagers[name].b = init;
	_Platform_effectManagers[name].c = F3(function(router, subList, state)
	{
		subs = subList;
		return init;
	});

	// PUBLIC API

	function send(incomingValue)
	{
		var result = A2(_Json_run, converter, _Json_wrap(incomingValue));

		$elm$core$Result$isOk(result) || _Debug_crash(4, name, result.a);

		var value = result.a;
		for (var temp = subs; temp.b; temp = temp.b) // WHILE_CONS
		{
			sendToApp(temp.a(value));
		}
	}

	return { send: send };
}



// EXPORT ELM MODULES
//
// Have DEBUG and PROD versions so that we can (1) give nicer errors in
// debug mode and (2) not pay for the bits needed for that in prod mode.
//


function _Platform_export(exports)
{
	scope['Elm']
		? _Platform_mergeExportsProd(scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsProd(obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6)
				: _Platform_mergeExportsProd(obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}


function _Platform_export_UNUSED(exports)
{
	scope['Elm']
		? _Platform_mergeExportsDebug('Elm', scope['Elm'], exports)
		: scope['Elm'] = exports;
}


function _Platform_mergeExportsDebug(moduleName, obj, exports)
{
	for (var name in exports)
	{
		(name in obj)
			? (name == 'init')
				? _Debug_crash(6, moduleName)
				: _Platform_mergeExportsDebug(moduleName + '.' + name, obj[name], exports[name])
			: (obj[name] = exports[name]);
	}
}




// HELPERS


var _VirtualDom_divertHrefToApp;

var _VirtualDom_doc = typeof document !== 'undefined' ? document : {};


function _VirtualDom_appendChild(parent, child)
{
	parent.appendChild(child);
}

var _VirtualDom_init = F4(function(virtualNode, flagDecoder, debugMetadata, args)
{
	// NOTE: this function needs _Platform_export available to work

	/**/
	var node = args['node'];
	//*/
	/**_UNUSED/
	var node = args && args['node'] ? args['node'] : _Debug_crash(0);
	//*/

	node.parentNode.replaceChild(
		_VirtualDom_render(virtualNode, function() {}),
		node
	);

	return {};
});



// TEXT


function _VirtualDom_text(string)
{
	return {
		$: 0,
		a: string
	};
}



// NODE


var _VirtualDom_nodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 1,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_node = _VirtualDom_nodeNS(undefined);



// KEYED NODE


var _VirtualDom_keyedNodeNS = F2(function(namespace, tag)
{
	return F2(function(factList, kidList)
	{
		for (var kids = [], descendantsCount = 0; kidList.b; kidList = kidList.b) // WHILE_CONS
		{
			var kid = kidList.a;
			descendantsCount += (kid.b.b || 0);
			kids.push(kid);
		}
		descendantsCount += kids.length;

		return {
			$: 2,
			c: tag,
			d: _VirtualDom_organizeFacts(factList),
			e: kids,
			f: namespace,
			b: descendantsCount
		};
	});
});


var _VirtualDom_keyedNode = _VirtualDom_keyedNodeNS(undefined);



// CUSTOM


function _VirtualDom_custom(factList, model, render, diff)
{
	return {
		$: 3,
		d: _VirtualDom_organizeFacts(factList),
		g: model,
		h: render,
		i: diff
	};
}



// MAP


var _VirtualDom_map = F2(function(tagger, node)
{
	return {
		$: 4,
		j: tagger,
		k: node,
		b: 1 + (node.b || 0)
	};
});



// LAZY


function _VirtualDom_thunk(refs, thunk)
{
	return {
		$: 5,
		l: refs,
		m: thunk,
		k: undefined
	};
}

var _VirtualDom_lazy = F2(function(func, a)
{
	return _VirtualDom_thunk([func, a], function() {
		return func(a);
	});
});

var _VirtualDom_lazy2 = F3(function(func, a, b)
{
	return _VirtualDom_thunk([func, a, b], function() {
		return A2(func, a, b);
	});
});

var _VirtualDom_lazy3 = F4(function(func, a, b, c)
{
	return _VirtualDom_thunk([func, a, b, c], function() {
		return A3(func, a, b, c);
	});
});

var _VirtualDom_lazy4 = F5(function(func, a, b, c, d)
{
	return _VirtualDom_thunk([func, a, b, c, d], function() {
		return A4(func, a, b, c, d);
	});
});

var _VirtualDom_lazy5 = F6(function(func, a, b, c, d, e)
{
	return _VirtualDom_thunk([func, a, b, c, d, e], function() {
		return A5(func, a, b, c, d, e);
	});
});

var _VirtualDom_lazy6 = F7(function(func, a, b, c, d, e, f)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f], function() {
		return A6(func, a, b, c, d, e, f);
	});
});

var _VirtualDom_lazy7 = F8(function(func, a, b, c, d, e, f, g)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g], function() {
		return A7(func, a, b, c, d, e, f, g);
	});
});

var _VirtualDom_lazy8 = F9(function(func, a, b, c, d, e, f, g, h)
{
	return _VirtualDom_thunk([func, a, b, c, d, e, f, g, h], function() {
		return A8(func, a, b, c, d, e, f, g, h);
	});
});



// FACTS


var _VirtualDom_on = F2(function(key, handler)
{
	return {
		$: 'a0',
		n: key,
		o: handler
	};
});
var _VirtualDom_style = F2(function(key, value)
{
	return {
		$: 'a1',
		n: key,
		o: value
	};
});
var _VirtualDom_property = F2(function(key, value)
{
	return {
		$: 'a2',
		n: key,
		o: value
	};
});
var _VirtualDom_attribute = F2(function(key, value)
{
	return {
		$: 'a3',
		n: key,
		o: value
	};
});
var _VirtualDom_attributeNS = F3(function(namespace, key, value)
{
	return {
		$: 'a4',
		n: key,
		o: { f: namespace, o: value }
	};
});



// XSS ATTACK VECTOR CHECKS
//
// For some reason, tabs can appear in href protocols and it still works.
// So '\tjava\tSCRIPT:alert("!!!")' and 'javascript:alert("!!!")' are the same
// in practice. That is why _VirtualDom_RE_js and _VirtualDom_RE_js_html look
// so freaky.
//
// Pulling the regular expressions out to the top level gives a slight speed
// boost in small benchmarks (4-10%) but hoisting values to reduce allocation
// can be unpredictable in large programs where JIT may have a harder time with
// functions are not fully self-contained. The benefit is more that the js and
// js_html ones are so weird that I prefer to see them near each other.


var _VirtualDom_RE_script = /^script$/i;
var _VirtualDom_RE_on_formAction = /^(on|formAction$)/i;
var _VirtualDom_RE_js = /^\s*j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i;
var _VirtualDom_RE_js_html = /^\s*(j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:|d\s*a\s*t\s*a\s*:\s*t\s*e\s*x\s*t\s*\/\s*h\s*t\s*m\s*l\s*(,|;))/i;


function _VirtualDom_noScript(tag)
{
	return _VirtualDom_RE_script.test(tag) ? 'p' : tag;
}

function _VirtualDom_noOnOrFormAction(key)
{
	return _VirtualDom_RE_on_formAction.test(key) ? 'data-' + key : key;
}

function _VirtualDom_noInnerHtmlOrFormAction(key)
{
	return key == 'innerHTML' || key == 'outerHTML' || key == 'formAction' ? 'data-' + key : key;
}

function _VirtualDom_noJavaScriptUri(value)
{
	return _VirtualDom_RE_js.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlUri(value)
{
	return _VirtualDom_RE_js_html.test(value)
		? /**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		: value;
}

function _VirtualDom_noJavaScriptOrHtmlJson(value)
{
	return (
		(typeof _Json_unwrap(value) === 'string' && _VirtualDom_RE_js_html.test(_Json_unwrap(value)))
		||
		(Array.isArray(_Json_unwrap(value)) && _VirtualDom_RE_js_html.test(String(_Json_unwrap(value))))
	)
		? _Json_wrap(
			/**/''//*//**_UNUSED/'javascript:alert("This is an XSS vector. Please use ports or web components instead.")'//*/
		) : value;
}



// MAP FACTS


var _VirtualDom_mapAttribute = F2(function(func, attr)
{
	return (attr.$ === 'a0')
		? A2(_VirtualDom_on, attr.n, _VirtualDom_mapHandler(func, attr.o))
		: attr;
});

function _VirtualDom_mapHandler(func, handler)
{
	var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

	// 0 = Normal
	// 1 = MayStopPropagation
	// 2 = MayPreventDefault
	// 3 = Custom

	return {
		$: handler.$,
		a:
			!tag
				? A2($elm$json$Json$Decode$map, func, handler.a)
				:
			A3($elm$json$Json$Decode$map2,
				tag < 3
					? _VirtualDom_mapEventTuple
					: _VirtualDom_mapEventRecord,
				$elm$json$Json$Decode$succeed(func),
				handler.a
			)
	};
}

var _VirtualDom_mapEventTuple = F2(function(func, tuple)
{
	return _Utils_Tuple2(func(tuple.a), tuple.b);
});

var _VirtualDom_mapEventRecord = F2(function(func, record)
{
	return {
		bU: func(record.bU),
		aU: record.aU,
		aN: record.aN
	}
});



// ORGANIZE FACTS


function _VirtualDom_organizeFacts(factList)
{
	for (var facts = {}; factList.b; factList = factList.b) // WHILE_CONS
	{
		var entry = factList.a;

		var tag = entry.$;
		var key = entry.n;
		var value = entry.o;

		if (tag === 'a2')
		{
			(key === 'className')
				? _VirtualDom_addClass(facts, key, _Json_unwrap(value))
				: facts[key] = _Json_unwrap(value);

			continue;
		}

		var subFacts = facts[tag] || (facts[tag] = {});
		(tag === 'a3' && key === 'class')
			? _VirtualDom_addClass(subFacts, key, value)
			: subFacts[key] = value;
	}

	return facts;
}

function _VirtualDom_addClass(object, key, newClass)
{
	var classes = object[key];
	object[key] = classes ? classes + ' ' + newClass : newClass;
}



// RENDER


function _VirtualDom_render(vNode, eventNode)
{
	var tag = vNode.$;

	if (tag === 5)
	{
		return _VirtualDom_render(vNode.k || (vNode.k = vNode.m()), eventNode);
	}

	if (tag === 0)
	{
		return _VirtualDom_doc.createTextNode(vNode.a);
	}

	if (tag === 4)
	{
		var subNode = vNode.k;
		var tagger = vNode.j;

		while (subNode.$ === 4)
		{
			typeof tagger !== 'object'
				? tagger = [tagger, subNode.j]
				: tagger.push(subNode.j);

			subNode = subNode.k;
		}

		var subEventRoot = { j: tagger, p: eventNode };
		var domNode = _VirtualDom_render(subNode, subEventRoot);
		domNode.elm_event_node_ref = subEventRoot;
		return domNode;
	}

	if (tag === 3)
	{
		var domNode = vNode.h(vNode.g);
		_VirtualDom_applyFacts(domNode, eventNode, vNode.d);
		return domNode;
	}

	// at this point `tag` must be 1 or 2

	var domNode = vNode.f
		? _VirtualDom_doc.createElementNS(vNode.f, vNode.c)
		: _VirtualDom_doc.createElement(vNode.c);

	if (_VirtualDom_divertHrefToApp && vNode.c == 'a')
	{
		domNode.addEventListener('click', _VirtualDom_divertHrefToApp(domNode));
	}

	_VirtualDom_applyFacts(domNode, eventNode, vNode.d);

	for (var kids = vNode.e, i = 0; i < kids.length; i++)
	{
		_VirtualDom_appendChild(domNode, _VirtualDom_render(tag === 1 ? kids[i] : kids[i].b, eventNode));
	}

	return domNode;
}



// APPLY FACTS


function _VirtualDom_applyFacts(domNode, eventNode, facts)
{
	for (var key in facts)
	{
		var value = facts[key];

		key === 'a1'
			? _VirtualDom_applyStyles(domNode, value)
			:
		key === 'a0'
			? _VirtualDom_applyEvents(domNode, eventNode, value)
			:
		key === 'a3'
			? _VirtualDom_applyAttrs(domNode, value)
			:
		key === 'a4'
			? _VirtualDom_applyAttrsNS(domNode, value)
			:
		((key !== 'value' && key !== 'checked') || domNode[key] !== value) && (domNode[key] = value);
	}
}



// APPLY STYLES


function _VirtualDom_applyStyles(domNode, styles)
{
	var domNodeStyle = domNode.style;

	for (var key in styles)
	{
		domNodeStyle[key] = styles[key];
	}
}



// APPLY ATTRS


function _VirtualDom_applyAttrs(domNode, attrs)
{
	for (var key in attrs)
	{
		var value = attrs[key];
		typeof value !== 'undefined'
			? domNode.setAttribute(key, value)
			: domNode.removeAttribute(key);
	}
}



// APPLY NAMESPACED ATTRS


function _VirtualDom_applyAttrsNS(domNode, nsAttrs)
{
	for (var key in nsAttrs)
	{
		var pair = nsAttrs[key];
		var namespace = pair.f;
		var value = pair.o;

		typeof value !== 'undefined'
			? domNode.setAttributeNS(namespace, key, value)
			: domNode.removeAttributeNS(namespace, key);
	}
}



// APPLY EVENTS


function _VirtualDom_applyEvents(domNode, eventNode, events)
{
	var allCallbacks = domNode.elmFs || (domNode.elmFs = {});

	for (var key in events)
	{
		var newHandler = events[key];
		var oldCallback = allCallbacks[key];

		if (!newHandler)
		{
			domNode.removeEventListener(key, oldCallback);
			allCallbacks[key] = undefined;
			continue;
		}

		if (oldCallback)
		{
			var oldHandler = oldCallback.q;
			if (oldHandler.$ === newHandler.$)
			{
				oldCallback.q = newHandler;
				continue;
			}
			domNode.removeEventListener(key, oldCallback);
		}

		oldCallback = _VirtualDom_makeCallback(eventNode, newHandler);
		domNode.addEventListener(key, oldCallback,
			_VirtualDom_passiveSupported
			&& { passive: $elm$virtual_dom$VirtualDom$toHandlerInt(newHandler) < 2 }
		);
		allCallbacks[key] = oldCallback;
	}
}



// PASSIVE EVENTS


var _VirtualDom_passiveSupported;

try
{
	window.addEventListener('t', null, Object.defineProperty({}, 'passive', {
		get: function() { _VirtualDom_passiveSupported = true; }
	}));
}
catch(e) {}



// EVENT HANDLERS


function _VirtualDom_makeCallback(eventNode, initialHandler)
{
	function callback(event)
	{
		var handler = callback.q;
		var result = _Json_runHelp(handler.a, event);

		if (!$elm$core$Result$isOk(result))
		{
			return;
		}

		var tag = $elm$virtual_dom$VirtualDom$toHandlerInt(handler);

		// 0 = Normal
		// 1 = MayStopPropagation
		// 2 = MayPreventDefault
		// 3 = Custom

		var value = result.a;
		var message = !tag ? value : tag < 3 ? value.a : value.bU;
		var stopPropagation = tag == 1 ? value.b : tag == 3 && value.aU;
		var currentEventNode = (
			stopPropagation && event.stopPropagation(),
			(tag == 2 ? value.b : tag == 3 && value.aN) && event.preventDefault(),
			eventNode
		);
		var tagger;
		var i;
		while (tagger = currentEventNode.j)
		{
			if (typeof tagger == 'function')
			{
				message = tagger(message);
			}
			else
			{
				for (var i = tagger.length; i--; )
				{
					message = tagger[i](message);
				}
			}
			currentEventNode = currentEventNode.p;
		}
		currentEventNode(message, stopPropagation); // stopPropagation implies isSync
	}

	callback.q = initialHandler;

	return callback;
}

function _VirtualDom_equalEvents(x, y)
{
	return x.$ == y.$ && _Json_equality(x.a, y.a);
}



// DIFF


// TODO: Should we do patches like in iOS?
//
// type Patch
//   = At Int Patch
//   | Batch (List Patch)
//   | Change ...
//
// How could it not be better?
//
function _VirtualDom_diff(x, y)
{
	var patches = [];
	_VirtualDom_diffHelp(x, y, patches, 0);
	return patches;
}


function _VirtualDom_pushPatch(patches, type, index, data)
{
	var patch = {
		$: type,
		r: index,
		s: data,
		t: undefined,
		u: undefined
	};
	patches.push(patch);
	return patch;
}


function _VirtualDom_diffHelp(x, y, patches, index)
{
	if (x === y)
	{
		return;
	}

	var xType = x.$;
	var yType = y.$;

	// Bail if you run into different types of nodes. Implies that the
	// structure has changed significantly and it's not worth a diff.
	if (xType !== yType)
	{
		if (xType === 1 && yType === 2)
		{
			y = _VirtualDom_dekey(y);
			yType = 1;
		}
		else
		{
			_VirtualDom_pushPatch(patches, 0, index, y);
			return;
		}
	}

	// Now we know that both nodes are the same $.
	switch (yType)
	{
		case 5:
			var xRefs = x.l;
			var yRefs = y.l;
			var i = xRefs.length;
			var same = i === yRefs.length;
			while (same && i--)
			{
				same = xRefs[i] === yRefs[i];
			}
			if (same)
			{
				y.k = x.k;
				return;
			}
			y.k = y.m();
			var subPatches = [];
			_VirtualDom_diffHelp(x.k, y.k, subPatches, 0);
			subPatches.length > 0 && _VirtualDom_pushPatch(patches, 1, index, subPatches);
			return;

		case 4:
			// gather nested taggers
			var xTaggers = x.j;
			var yTaggers = y.j;
			var nesting = false;

			var xSubNode = x.k;
			while (xSubNode.$ === 4)
			{
				nesting = true;

				typeof xTaggers !== 'object'
					? xTaggers = [xTaggers, xSubNode.j]
					: xTaggers.push(xSubNode.j);

				xSubNode = xSubNode.k;
			}

			var ySubNode = y.k;
			while (ySubNode.$ === 4)
			{
				nesting = true;

				typeof yTaggers !== 'object'
					? yTaggers = [yTaggers, ySubNode.j]
					: yTaggers.push(ySubNode.j);

				ySubNode = ySubNode.k;
			}

			// Just bail if different numbers of taggers. This implies the
			// structure of the virtual DOM has changed.
			if (nesting && xTaggers.length !== yTaggers.length)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			// check if taggers are "the same"
			if (nesting ? !_VirtualDom_pairwiseRefEqual(xTaggers, yTaggers) : xTaggers !== yTaggers)
			{
				_VirtualDom_pushPatch(patches, 2, index, yTaggers);
			}

			// diff everything below the taggers
			_VirtualDom_diffHelp(xSubNode, ySubNode, patches, index + 1);
			return;

		case 0:
			if (x.a !== y.a)
			{
				_VirtualDom_pushPatch(patches, 3, index, y.a);
			}
			return;

		case 1:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKids);
			return;

		case 2:
			_VirtualDom_diffNodes(x, y, patches, index, _VirtualDom_diffKeyedKids);
			return;

		case 3:
			if (x.h !== y.h)
			{
				_VirtualDom_pushPatch(patches, 0, index, y);
				return;
			}

			var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
			factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

			var patch = y.i(x.g, y.g);
			patch && _VirtualDom_pushPatch(patches, 5, index, patch);

			return;
	}
}

// assumes the incoming arrays are the same length
function _VirtualDom_pairwiseRefEqual(as, bs)
{
	for (var i = 0; i < as.length; i++)
	{
		if (as[i] !== bs[i])
		{
			return false;
		}
	}

	return true;
}

function _VirtualDom_diffNodes(x, y, patches, index, diffKids)
{
	// Bail if obvious indicators have changed. Implies more serious
	// structural changes such that it's not worth it to diff.
	if (x.c !== y.c || x.f !== y.f)
	{
		_VirtualDom_pushPatch(patches, 0, index, y);
		return;
	}

	var factsDiff = _VirtualDom_diffFacts(x.d, y.d);
	factsDiff && _VirtualDom_pushPatch(patches, 4, index, factsDiff);

	diffKids(x, y, patches, index);
}



// DIFF FACTS


// TODO Instead of creating a new diff object, it's possible to just test if
// there *is* a diff. During the actual patch, do the diff again and make the
// modifications directly. This way, there's no new allocations. Worth it?
function _VirtualDom_diffFacts(x, y, category)
{
	var diff;

	// look for changes and removals
	for (var xKey in x)
	{
		if (xKey === 'a1' || xKey === 'a0' || xKey === 'a3' || xKey === 'a4')
		{
			var subDiff = _VirtualDom_diffFacts(x[xKey], y[xKey] || {}, xKey);
			if (subDiff)
			{
				diff = diff || {};
				diff[xKey] = subDiff;
			}
			continue;
		}

		// remove if not in the new facts
		if (!(xKey in y))
		{
			diff = diff || {};
			diff[xKey] =
				!category
					? (typeof x[xKey] === 'string' ? '' : null)
					:
				(category === 'a1')
					? ''
					:
				(category === 'a0' || category === 'a3')
					? undefined
					:
				{ f: x[xKey].f, o: undefined };

			continue;
		}

		var xValue = x[xKey];
		var yValue = y[xKey];

		// reference equal, so don't worry about it
		if (xValue === yValue && xKey !== 'value' && xKey !== 'checked'
			|| category === 'a0' && _VirtualDom_equalEvents(xValue, yValue))
		{
			continue;
		}

		diff = diff || {};
		diff[xKey] = yValue;
	}

	// add new stuff
	for (var yKey in y)
	{
		if (!(yKey in x))
		{
			diff = diff || {};
			diff[yKey] = y[yKey];
		}
	}

	return diff;
}



// DIFF KIDS


function _VirtualDom_diffKids(xParent, yParent, patches, index)
{
	var xKids = xParent.e;
	var yKids = yParent.e;

	var xLen = xKids.length;
	var yLen = yKids.length;

	// FIGURE OUT IF THERE ARE INSERTS OR REMOVALS

	if (xLen > yLen)
	{
		_VirtualDom_pushPatch(patches, 6, index, {
			v: yLen,
			i: xLen - yLen
		});
	}
	else if (xLen < yLen)
	{
		_VirtualDom_pushPatch(patches, 7, index, {
			v: xLen,
			e: yKids
		});
	}

	// PAIRWISE DIFF EVERYTHING ELSE

	for (var minLen = xLen < yLen ? xLen : yLen, i = 0; i < minLen; i++)
	{
		var xKid = xKids[i];
		_VirtualDom_diffHelp(xKid, yKids[i], patches, ++index);
		index += xKid.b || 0;
	}
}



// KEYED DIFF


function _VirtualDom_diffKeyedKids(xParent, yParent, patches, rootIndex)
{
	var localPatches = [];

	var changes = {}; // Dict String Entry
	var inserts = []; // Array { index : Int, entry : Entry }
	// type Entry = { tag : String, vnode : VNode, index : Int, data : _ }

	var xKids = xParent.e;
	var yKids = yParent.e;
	var xLen = xKids.length;
	var yLen = yKids.length;
	var xIndex = 0;
	var yIndex = 0;

	var index = rootIndex;

	while (xIndex < xLen && yIndex < yLen)
	{
		var x = xKids[xIndex];
		var y = yKids[yIndex];

		var xKey = x.a;
		var yKey = y.a;
		var xNode = x.b;
		var yNode = y.b;

		var newMatch = undefined;
		var oldMatch = undefined;

		// check if keys match

		if (xKey === yKey)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNode, localPatches, index);
			index += xNode.b || 0;

			xIndex++;
			yIndex++;
			continue;
		}

		// look ahead 1 to detect insertions and removals.

		var xNext = xKids[xIndex + 1];
		var yNext = yKids[yIndex + 1];

		if (xNext)
		{
			var xNextKey = xNext.a;
			var xNextNode = xNext.b;
			oldMatch = yKey === xNextKey;
		}

		if (yNext)
		{
			var yNextKey = yNext.a;
			var yNextNode = yNext.b;
			newMatch = xKey === yNextKey;
		}


		// swap x and y
		if (newMatch && oldMatch)
		{
			index++;
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			_VirtualDom_insertNode(changes, localPatches, xKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNextNode, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		// insert y
		if (newMatch)
		{
			index++;
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			_VirtualDom_diffHelp(xNode, yNextNode, localPatches, index);
			index += xNode.b || 0;

			xIndex += 1;
			yIndex += 2;
			continue;
		}

		// remove x
		if (oldMatch)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 1;
			continue;
		}

		// remove x, insert y
		if (xNext && xNextKey === yNextKey)
		{
			index++;
			_VirtualDom_removeNode(changes, localPatches, xKey, xNode, index);
			_VirtualDom_insertNode(changes, localPatches, yKey, yNode, yIndex, inserts);
			index += xNode.b || 0;

			index++;
			_VirtualDom_diffHelp(xNextNode, yNextNode, localPatches, index);
			index += xNextNode.b || 0;

			xIndex += 2;
			yIndex += 2;
			continue;
		}

		break;
	}

	// eat up any remaining nodes with removeNode and insertNode

	while (xIndex < xLen)
	{
		index++;
		var x = xKids[xIndex];
		var xNode = x.b;
		_VirtualDom_removeNode(changes, localPatches, x.a, xNode, index);
		index += xNode.b || 0;
		xIndex++;
	}

	while (yIndex < yLen)
	{
		var endInserts = endInserts || [];
		var y = yKids[yIndex];
		_VirtualDom_insertNode(changes, localPatches, y.a, y.b, undefined, endInserts);
		yIndex++;
	}

	if (localPatches.length > 0 || inserts.length > 0 || endInserts)
	{
		_VirtualDom_pushPatch(patches, 8, rootIndex, {
			w: localPatches,
			x: inserts,
			y: endInserts
		});
	}
}



// CHANGES FROM KEYED DIFF


var _VirtualDom_POSTFIX = '_elmW6BL';


function _VirtualDom_insertNode(changes, localPatches, key, vnode, yIndex, inserts)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		entry = {
			c: 0,
			z: vnode,
			r: yIndex,
			s: undefined
		};

		inserts.push({ r: yIndex, A: entry });
		changes[key] = entry;

		return;
	}

	// this key was removed earlier, a match!
	if (entry.c === 1)
	{
		inserts.push({ r: yIndex, A: entry });

		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(entry.z, vnode, subPatches, entry.r);
		entry.r = yIndex;
		entry.s.s = {
			w: subPatches,
			A: entry
		};

		return;
	}

	// this key has already been inserted or moved, a duplicate!
	_VirtualDom_insertNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, yIndex, inserts);
}


function _VirtualDom_removeNode(changes, localPatches, key, vnode, index)
{
	var entry = changes[key];

	// never seen this key before
	if (!entry)
	{
		var patch = _VirtualDom_pushPatch(localPatches, 9, index, undefined);

		changes[key] = {
			c: 1,
			z: vnode,
			r: index,
			s: patch
		};

		return;
	}

	// this key was inserted earlier, a match!
	if (entry.c === 0)
	{
		entry.c = 2;
		var subPatches = [];
		_VirtualDom_diffHelp(vnode, entry.z, subPatches, index);

		_VirtualDom_pushPatch(localPatches, 9, index, {
			w: subPatches,
			A: entry
		});

		return;
	}

	// this key has already been removed or moved, a duplicate!
	_VirtualDom_removeNode(changes, localPatches, key + _VirtualDom_POSTFIX, vnode, index);
}



// ADD DOM NODES
//
// Each DOM node has an "index" assigned in order of traversal. It is important
// to minimize our crawl over the actual DOM, so these indexes (along with the
// descendantsCount of virtual nodes) let us skip touching entire subtrees of
// the DOM if we know there are no patches there.


function _VirtualDom_addDomNodes(domNode, vNode, patches, eventNode)
{
	_VirtualDom_addDomNodesHelp(domNode, vNode, patches, 0, 0, vNode.b, eventNode);
}


// assumes `patches` is non-empty and indexes increase monotonically.
function _VirtualDom_addDomNodesHelp(domNode, vNode, patches, i, low, high, eventNode)
{
	var patch = patches[i];
	var index = patch.r;

	while (index === low)
	{
		var patchType = patch.$;

		if (patchType === 1)
		{
			_VirtualDom_addDomNodes(domNode, vNode.k, patch.s, eventNode);
		}
		else if (patchType === 8)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var subPatches = patch.s.w;
			if (subPatches.length > 0)
			{
				_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
			}
		}
		else if (patchType === 9)
		{
			patch.t = domNode;
			patch.u = eventNode;

			var data = patch.s;
			if (data)
			{
				data.A.s = domNode;
				var subPatches = data.w;
				if (subPatches.length > 0)
				{
					_VirtualDom_addDomNodesHelp(domNode, vNode, subPatches, 0, low, high, eventNode);
				}
			}
		}
		else
		{
			patch.t = domNode;
			patch.u = eventNode;
		}

		i++;

		if (!(patch = patches[i]) || (index = patch.r) > high)
		{
			return i;
		}
	}

	var tag = vNode.$;

	if (tag === 4)
	{
		var subNode = vNode.k;

		while (subNode.$ === 4)
		{
			subNode = subNode.k;
		}

		return _VirtualDom_addDomNodesHelp(domNode, subNode, patches, i, low + 1, high, domNode.elm_event_node_ref);
	}

	// tag must be 1 or 2 at this point

	var vKids = vNode.e;
	var childNodes = domNode.childNodes;
	for (var j = 0; j < vKids.length; j++)
	{
		low++;
		var vKid = tag === 1 ? vKids[j] : vKids[j].b;
		var nextLow = low + (vKid.b || 0);
		if (low <= index && index <= nextLow)
		{
			i = _VirtualDom_addDomNodesHelp(childNodes[j], vKid, patches, i, low, nextLow, eventNode);
			if (!(patch = patches[i]) || (index = patch.r) > high)
			{
				return i;
			}
		}
		low = nextLow;
	}
	return i;
}



// APPLY PATCHES


function _VirtualDom_applyPatches(rootDomNode, oldVirtualNode, patches, eventNode)
{
	if (patches.length === 0)
	{
		return rootDomNode;
	}

	_VirtualDom_addDomNodes(rootDomNode, oldVirtualNode, patches, eventNode);
	return _VirtualDom_applyPatchesHelp(rootDomNode, patches);
}

function _VirtualDom_applyPatchesHelp(rootDomNode, patches)
{
	for (var i = 0; i < patches.length; i++)
	{
		var patch = patches[i];
		var localDomNode = patch.t
		var newNode = _VirtualDom_applyPatch(localDomNode, patch);
		if (localDomNode === rootDomNode)
		{
			rootDomNode = newNode;
		}
	}
	return rootDomNode;
}

function _VirtualDom_applyPatch(domNode, patch)
{
	switch (patch.$)
	{
		case 0:
			return _VirtualDom_applyPatchRedraw(domNode, patch.s, patch.u);

		case 4:
			_VirtualDom_applyFacts(domNode, patch.u, patch.s);
			return domNode;

		case 3:
			domNode.replaceData(0, domNode.length, patch.s);
			return domNode;

		case 1:
			return _VirtualDom_applyPatchesHelp(domNode, patch.s);

		case 2:
			if (domNode.elm_event_node_ref)
			{
				domNode.elm_event_node_ref.j = patch.s;
			}
			else
			{
				domNode.elm_event_node_ref = { j: patch.s, p: patch.u };
			}
			return domNode;

		case 6:
			var data = patch.s;
			for (var i = 0; i < data.i; i++)
			{
				domNode.removeChild(domNode.childNodes[data.v]);
			}
			return domNode;

		case 7:
			var data = patch.s;
			var kids = data.e;
			var i = data.v;
			var theEnd = domNode.childNodes[i];
			for (; i < kids.length; i++)
			{
				domNode.insertBefore(_VirtualDom_render(kids[i], patch.u), theEnd);
			}
			return domNode;

		case 9:
			var data = patch.s;
			if (!data)
			{
				domNode.parentNode.removeChild(domNode);
				return domNode;
			}
			var entry = data.A;
			if (typeof entry.r !== 'undefined')
			{
				domNode.parentNode.removeChild(domNode);
			}
			entry.s = _VirtualDom_applyPatchesHelp(domNode, data.w);
			return domNode;

		case 8:
			return _VirtualDom_applyPatchReorder(domNode, patch);

		case 5:
			return patch.s(domNode);

		default:
			_Debug_crash(10); // 'Ran into an unknown patch!'
	}
}


function _VirtualDom_applyPatchRedraw(domNode, vNode, eventNode)
{
	var parentNode = domNode.parentNode;
	var newNode = _VirtualDom_render(vNode, eventNode);

	if (!newNode.elm_event_node_ref)
	{
		newNode.elm_event_node_ref = domNode.elm_event_node_ref;
	}

	if (parentNode && newNode !== domNode)
	{
		parentNode.replaceChild(newNode, domNode);
	}
	return newNode;
}


function _VirtualDom_applyPatchReorder(domNode, patch)
{
	var data = patch.s;

	// remove end inserts
	var frag = _VirtualDom_applyPatchReorderEndInsertsHelp(data.y, patch);

	// removals
	domNode = _VirtualDom_applyPatchesHelp(domNode, data.w);

	// inserts
	var inserts = data.x;
	for (var i = 0; i < inserts.length; i++)
	{
		var insert = inserts[i];
		var entry = insert.A;
		var node = entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u);
		domNode.insertBefore(node, domNode.childNodes[insert.r]);
	}

	// add end inserts
	if (frag)
	{
		_VirtualDom_appendChild(domNode, frag);
	}

	return domNode;
}


function _VirtualDom_applyPatchReorderEndInsertsHelp(endInserts, patch)
{
	if (!endInserts)
	{
		return;
	}

	var frag = _VirtualDom_doc.createDocumentFragment();
	for (var i = 0; i < endInserts.length; i++)
	{
		var insert = endInserts[i];
		var entry = insert.A;
		_VirtualDom_appendChild(frag, entry.c === 2
			? entry.s
			: _VirtualDom_render(entry.z, patch.u)
		);
	}
	return frag;
}


function _VirtualDom_virtualize(node)
{
	// TEXT NODES

	if (node.nodeType === 3)
	{
		return _VirtualDom_text(node.textContent);
	}


	// WEIRD NODES

	if (node.nodeType !== 1)
	{
		return _VirtualDom_text('');
	}


	// ELEMENT NODES

	var attrList = _List_Nil;
	var attrs = node.attributes;
	for (var i = attrs.length; i--; )
	{
		var attr = attrs[i];
		var name = attr.name;
		var value = attr.value;
		attrList = _List_Cons( A2(_VirtualDom_attribute, name, value), attrList );
	}

	var tag = node.tagName.toLowerCase();
	var kidList = _List_Nil;
	var kids = node.childNodes;

	for (var i = kids.length; i--; )
	{
		kidList = _List_Cons(_VirtualDom_virtualize(kids[i]), kidList);
	}
	return A3(_VirtualDom_node, tag, attrList, kidList);
}

function _VirtualDom_dekey(keyedNode)
{
	var keyedKids = keyedNode.e;
	var len = keyedKids.length;
	var kids = new Array(len);
	for (var i = 0; i < len; i++)
	{
		kids[i] = keyedKids[i].b;
	}

	return {
		$: 1,
		c: keyedNode.c,
		d: keyedNode.d,
		e: kids,
		f: keyedNode.f,
		b: keyedNode.b
	};
}




// ELEMENT


var _Debugger_element;

var _Browser_element = _Debugger_element || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.eb,
		impl.fL,
		impl.fy,
		function(sendToApp, initialModel) {
			var view = impl.f7;
			/**/
			var domNode = args['node'];
			//*/
			/**_UNUSED/
			var domNode = args && args['node'] ? args['node'] : _Debug_crash(0);
			//*/
			var currNode = _VirtualDom_virtualize(domNode);

			return _Browser_makeAnimator(initialModel, function(model)
			{
				var nextNode = view(model);
				var patches = _VirtualDom_diff(currNode, nextNode);
				domNode = _VirtualDom_applyPatches(domNode, currNode, patches, sendToApp);
				currNode = nextNode;
			});
		}
	);
});



// DOCUMENT


var _Debugger_document;

var _Browser_document = _Debugger_document || F4(function(impl, flagDecoder, debugMetadata, args)
{
	return _Platform_initialize(
		flagDecoder,
		args,
		impl.eb,
		impl.fL,
		impl.fy,
		function(sendToApp, initialModel) {
			var divertHrefToApp = impl.aR && impl.aR(sendToApp)
			var view = impl.f7;
			var title = _VirtualDom_doc.title;
			var bodyNode = _VirtualDom_doc.body;
			var currNode = _VirtualDom_virtualize(bodyNode);
			return _Browser_makeAnimator(initialModel, function(model)
			{
				_VirtualDom_divertHrefToApp = divertHrefToApp;
				var doc = view(model);
				var nextNode = _VirtualDom_node('body')(_List_Nil)(doc.$7);
				var patches = _VirtualDom_diff(currNode, nextNode);
				bodyNode = _VirtualDom_applyPatches(bodyNode, currNode, patches, sendToApp);
				currNode = nextNode;
				_VirtualDom_divertHrefToApp = 0;
				(title !== doc.fG) && (_VirtualDom_doc.title = title = doc.fG);
			});
		}
	);
});



// ANIMATION


var _Browser_cancelAnimationFrame =
	typeof cancelAnimationFrame !== 'undefined'
		? cancelAnimationFrame
		: function(id) { clearTimeout(id); };

var _Browser_requestAnimationFrame =
	typeof requestAnimationFrame !== 'undefined'
		? requestAnimationFrame
		: function(callback) { return setTimeout(callback, 1000 / 60); };


function _Browser_makeAnimator(model, draw)
{
	draw(model);

	var state = 0;

	function updateIfNeeded()
	{
		state = state === 1
			? 0
			: ( _Browser_requestAnimationFrame(updateIfNeeded), draw(model), 1 );
	}

	return function(nextModel, isSync)
	{
		model = nextModel;

		isSync
			? ( draw(model),
				state === 2 && (state = 1)
				)
			: ( state === 0 && _Browser_requestAnimationFrame(updateIfNeeded),
				state = 2
				);
	};
}



// APPLICATION


function _Browser_application(impl)
{
	var onUrlChange = impl.eK;
	var onUrlRequest = impl.eL;
	var key = function() { key.a(onUrlChange(_Browser_getUrl())); };

	return _Browser_document({
		aR: function(sendToApp)
		{
			key.a = sendToApp;
			_Browser_window.addEventListener('popstate', key);
			_Browser_window.navigator.userAgent.indexOf('Trident') < 0 || _Browser_window.addEventListener('hashchange', key);

			return F2(function(domNode, event)
			{
				if (!event.ctrlKey && !event.metaKey && !event.shiftKey && event.button < 1 && !domNode.target && !domNode.hasAttribute('download'))
				{
					event.preventDefault();
					var href = domNode.href;
					var curr = _Browser_getUrl();
					var next = $elm$url$Url$fromString(href).a;
					sendToApp(onUrlRequest(
						(next
							&& curr.cm === next.cm
							&& curr.bI === next.bI
							&& curr.cj.a === next.cj.a
						)
							? $elm$browser$Browser$Internal(next)
							: $elm$browser$Browser$External(href)
					));
				}
			});
		},
		eb: function(flags)
		{
			return A3(impl.eb, flags, _Browser_getUrl(), key);
		},
		f7: impl.f7,
		fL: impl.fL,
		fy: impl.fy
	});
}

function _Browser_getUrl()
{
	return $elm$url$Url$fromString(_VirtualDom_doc.location.href).a || _Debug_crash(1);
}

var _Browser_go = F2(function(key, n)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		n && history.go(n);
		key();
	}));
});

var _Browser_pushUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.pushState({}, '', url);
		key();
	}));
});

var _Browser_replaceUrl = F2(function(key, url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function() {
		history.replaceState({}, '', url);
		key();
	}));
});



// GLOBAL EVENTS


var _Browser_fakeNode = { addEventListener: function() {}, removeEventListener: function() {} };
var _Browser_doc = typeof document !== 'undefined' ? document : _Browser_fakeNode;
var _Browser_window = typeof window !== 'undefined' ? window : _Browser_fakeNode;

var _Browser_on = F3(function(node, eventName, sendToSelf)
{
	return _Scheduler_spawn(_Scheduler_binding(function(callback)
	{
		function handler(event)	{ _Scheduler_rawSpawn(sendToSelf(event)); }
		node.addEventListener(eventName, handler, _VirtualDom_passiveSupported && { passive: true });
		return function() { node.removeEventListener(eventName, handler); };
	}));
});

var _Browser_decodeEvent = F2(function(decoder, event)
{
	var result = _Json_runHelp(decoder, event);
	return $elm$core$Result$isOk(result) ? $elm$core$Maybe$Just(result.a) : $elm$core$Maybe$Nothing;
});



// PAGE VISIBILITY


function _Browser_visibilityInfo()
{
	return (typeof _VirtualDom_doc.hidden !== 'undefined')
		? { d6: 'hidden', ds: 'visibilitychange' }
		:
	(typeof _VirtualDom_doc.mozHidden !== 'undefined')
		? { d6: 'mozHidden', ds: 'mozvisibilitychange' }
		:
	(typeof _VirtualDom_doc.msHidden !== 'undefined')
		? { d6: 'msHidden', ds: 'msvisibilitychange' }
		:
	(typeof _VirtualDom_doc.webkitHidden !== 'undefined')
		? { d6: 'webkitHidden', ds: 'webkitvisibilitychange' }
		: { d6: 'hidden', ds: 'visibilitychange' };
}



// ANIMATION FRAMES


function _Browser_rAF()
{
	return _Scheduler_binding(function(callback)
	{
		var id = _Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(Date.now()));
		});

		return function() {
			_Browser_cancelAnimationFrame(id);
		};
	});
}


function _Browser_now()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(Date.now()));
	});
}



// DOM STUFF


function _Browser_withNode(id, doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			var node = document.getElementById(id);
			callback(node
				? _Scheduler_succeed(doStuff(node))
				: _Scheduler_fail($elm$browser$Browser$Dom$NotFound(id))
			);
		});
	});
}


function _Browser_withWindow(doStuff)
{
	return _Scheduler_binding(function(callback)
	{
		_Browser_requestAnimationFrame(function() {
			callback(_Scheduler_succeed(doStuff()));
		});
	});
}


// FOCUS and BLUR


var _Browser_call = F2(function(functionName, id)
{
	return _Browser_withNode(id, function(node) {
		node[functionName]();
		return _Utils_Tuple0;
	});
});



// WINDOW VIEWPORT


function _Browser_getViewport()
{
	return {
		cy: _Browser_getScene(),
		da: {
			gb: _Browser_window.pageXOffset,
			gc: _Browser_window.pageYOffset,
			f8: _Browser_doc.documentElement.clientWidth,
			d4: _Browser_doc.documentElement.clientHeight
		}
	};
}

function _Browser_getScene()
{
	var body = _Browser_doc.body;
	var elem = _Browser_doc.documentElement;
	return {
		f8: Math.max(body.scrollWidth, body.offsetWidth, elem.scrollWidth, elem.offsetWidth, elem.clientWidth),
		d4: Math.max(body.scrollHeight, body.offsetHeight, elem.scrollHeight, elem.offsetHeight, elem.clientHeight)
	};
}

var _Browser_setViewport = F2(function(x, y)
{
	return _Browser_withWindow(function()
	{
		_Browser_window.scroll(x, y);
		return _Utils_Tuple0;
	});
});



// ELEMENT VIEWPORT


function _Browser_getViewportOf(id)
{
	return _Browser_withNode(id, function(node)
	{
		return {
			cy: {
				f8: node.scrollWidth,
				d4: node.scrollHeight
			},
			da: {
				gb: node.scrollLeft,
				gc: node.scrollTop,
				f8: node.clientWidth,
				d4: node.clientHeight
			}
		};
	});
}


var _Browser_setViewportOf = F3(function(id, x, y)
{
	return _Browser_withNode(id, function(node)
	{
		node.scrollLeft = x;
		node.scrollTop = y;
		return _Utils_Tuple0;
	});
});



// ELEMENT


function _Browser_getElement(id)
{
	return _Browser_withNode(id, function(node)
	{
		var rect = node.getBoundingClientRect();
		var x = _Browser_window.pageXOffset;
		var y = _Browser_window.pageYOffset;
		return {
			cy: _Browser_getScene(),
			da: {
				gb: x,
				gc: y,
				f8: _Browser_doc.documentElement.clientWidth,
				d4: _Browser_doc.documentElement.clientHeight
			},
			dJ: {
				gb: x + rect.left,
				gc: y + rect.top,
				f8: rect.width,
				d4: rect.height
			}
		};
	});
}



// LOAD and RELOAD


function _Browser_reload(skipCache)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		_VirtualDom_doc.location.reload(skipCache);
	}));
}

function _Browser_load(url)
{
	return A2($elm$core$Task$perform, $elm$core$Basics$never, _Scheduler_binding(function(callback)
	{
		try
		{
			_Browser_window.location = url;
		}
		catch(err)
		{
			// Only Firefox can throw a NS_ERROR_MALFORMED_URI exception here.
			// Other browsers reload the page, so let's be consistent about that.
			_VirtualDom_doc.location.reload(false);
		}
	}));
}



function _Time_now(millisToPosix)
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(millisToPosix(Date.now())));
	});
}

var _Time_setInterval = F2(function(interval, task)
{
	return _Scheduler_binding(function(callback)
	{
		var id = setInterval(function() { _Scheduler_rawSpawn(task); }, interval);
		return function() { clearInterval(id); };
	});
});

function _Time_here()
{
	return _Scheduler_binding(function(callback)
	{
		callback(_Scheduler_succeed(
			A2($elm$time$Time$customZone, -(new Date().getTimezoneOffset()), _List_Nil)
		));
	});
}


function _Time_getZoneName()
{
	return _Scheduler_binding(function(callback)
	{
		try
		{
			var name = $elm$time$Time$Name(Intl.DateTimeFormat().resolvedOptions().timeZone);
		}
		catch (e)
		{
			var name = $elm$time$Time$Offset(new Date().getTimezoneOffset());
		}
		callback(_Scheduler_succeed(name));
	});
}



var _Bitwise_and = F2(function(a, b)
{
	return a & b;
});

var _Bitwise_or = F2(function(a, b)
{
	return a | b;
});

var _Bitwise_xor = F2(function(a, b)
{
	return a ^ b;
});

function _Bitwise_complement(a)
{
	return ~a;
};

var _Bitwise_shiftLeftBy = F2(function(offset, a)
{
	return a << offset;
});

var _Bitwise_shiftRightBy = F2(function(offset, a)
{
	return a >> offset;
});

var _Bitwise_shiftRightZfBy = F2(function(offset, a)
{
	return a >>> offset;
});
var $elm$core$Basics$EQ = 1;
var $elm$core$Basics$GT = 2;
var $elm$core$Basics$LT = 0;
var $elm$core$List$cons = _List_cons;
var $elm$core$Dict$foldr = F3(
	function (func, acc, t) {
		foldr:
		while (true) {
			if (t.$ === -2) {
				return acc;
			} else {
				var key = t.b;
				var value = t.c;
				var left = t.d;
				var right = t.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldr, func, acc, right)),
					$temp$t = left;
				func = $temp$func;
				acc = $temp$acc;
				t = $temp$t;
				continue foldr;
			}
		}
	});
var $elm$core$Dict$toList = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, list) {
				return A2(
					$elm$core$List$cons,
					_Utils_Tuple2(key, value),
					list);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Dict$keys = function (dict) {
	return A3(
		$elm$core$Dict$foldr,
		F3(
			function (key, value, keyList) {
				return A2($elm$core$List$cons, key, keyList);
			}),
		_List_Nil,
		dict);
};
var $elm$core$Set$toList = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$keys(dict);
};
var $elm$core$Elm$JsArray$foldr = _JsArray_foldr;
var $elm$core$Array$foldr = F3(
	function (func, baseCase, _v0) {
		var tree = _v0.c;
		var tail = _v0.d;
		var helper = F2(
			function (node, acc) {
				if (!node.$) {
					var subTree = node.a;
					return A3($elm$core$Elm$JsArray$foldr, helper, acc, subTree);
				} else {
					var values = node.a;
					return A3($elm$core$Elm$JsArray$foldr, func, acc, values);
				}
			});
		return A3(
			$elm$core$Elm$JsArray$foldr,
			helper,
			A3($elm$core$Elm$JsArray$foldr, func, baseCase, tail),
			tree);
	});
var $elm$core$Array$toList = function (array) {
	return A3($elm$core$Array$foldr, $elm$core$List$cons, _List_Nil, array);
};
var $elm$core$Result$Err = function (a) {
	return {$: 1, a: a};
};
var $elm$json$Json$Decode$Failure = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $elm$json$Json$Decode$Field = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$json$Json$Decode$Index = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$Result$Ok = function (a) {
	return {$: 0, a: a};
};
var $elm$json$Json$Decode$OneOf = function (a) {
	return {$: 2, a: a};
};
var $elm$core$Basics$False = 1;
var $elm$core$Basics$add = _Basics_add;
var $elm$core$Maybe$Just = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Maybe$Nothing = {$: 1};
var $elm$core$String$all = _String_all;
var $elm$core$Basics$and = _Basics_and;
var $elm$core$Basics$append = _Utils_append;
var $elm$json$Json$Encode$encode = _Json_encode;
var $elm$core$String$fromInt = _String_fromNumber;
var $elm$core$String$join = F2(
	function (sep, chunks) {
		return A2(
			_String_join,
			sep,
			_List_toArray(chunks));
	});
var $elm$core$String$split = F2(
	function (sep, string) {
		return _List_fromArray(
			A2(_String_split, sep, string));
	});
var $elm$json$Json$Decode$indent = function (str) {
	return A2(
		$elm$core$String$join,
		'\n    ',
		A2($elm$core$String$split, '\n', str));
};
var $elm$core$List$foldl = F3(
	function (func, acc, list) {
		foldl:
		while (true) {
			if (!list.b) {
				return acc;
			} else {
				var x = list.a;
				var xs = list.b;
				var $temp$func = func,
					$temp$acc = A2(func, x, acc),
					$temp$list = xs;
				func = $temp$func;
				acc = $temp$acc;
				list = $temp$list;
				continue foldl;
			}
		}
	});
var $elm$core$List$length = function (xs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, i) {
				return i + 1;
			}),
		0,
		xs);
};
var $elm$core$List$map2 = _List_map2;
var $elm$core$Basics$le = _Utils_le;
var $elm$core$Basics$sub = _Basics_sub;
var $elm$core$List$rangeHelp = F3(
	function (lo, hi, list) {
		rangeHelp:
		while (true) {
			if (_Utils_cmp(lo, hi) < 1) {
				var $temp$lo = lo,
					$temp$hi = hi - 1,
					$temp$list = A2($elm$core$List$cons, hi, list);
				lo = $temp$lo;
				hi = $temp$hi;
				list = $temp$list;
				continue rangeHelp;
			} else {
				return list;
			}
		}
	});
var $elm$core$List$range = F2(
	function (lo, hi) {
		return A3($elm$core$List$rangeHelp, lo, hi, _List_Nil);
	});
var $elm$core$List$indexedMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$map2,
			f,
			A2(
				$elm$core$List$range,
				0,
				$elm$core$List$length(xs) - 1),
			xs);
	});
var $elm$core$Char$toCode = _Char_toCode;
var $elm$core$Char$isLower = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (97 <= code) && (code <= 122);
};
var $elm$core$Char$isUpper = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 90) && (65 <= code);
};
var $elm$core$Basics$or = _Basics_or;
var $elm$core$Char$isAlpha = function (_char) {
	return $elm$core$Char$isLower(_char) || $elm$core$Char$isUpper(_char);
};
var $elm$core$Char$isDigit = function (_char) {
	var code = $elm$core$Char$toCode(_char);
	return (code <= 57) && (48 <= code);
};
var $elm$core$Char$isAlphaNum = function (_char) {
	return $elm$core$Char$isLower(_char) || ($elm$core$Char$isUpper(_char) || $elm$core$Char$isDigit(_char));
};
var $elm$core$List$reverse = function (list) {
	return A3($elm$core$List$foldl, $elm$core$List$cons, _List_Nil, list);
};
var $elm$core$String$uncons = _String_uncons;
var $elm$json$Json$Decode$errorOneOf = F2(
	function (i, error) {
		return '\n\n(' + ($elm$core$String$fromInt(i + 1) + (') ' + $elm$json$Json$Decode$indent(
			$elm$json$Json$Decode$errorToString(error))));
	});
var $elm$json$Json$Decode$errorToString = function (error) {
	return A2($elm$json$Json$Decode$errorToStringHelp, error, _List_Nil);
};
var $elm$json$Json$Decode$errorToStringHelp = F2(
	function (error, context) {
		errorToStringHelp:
		while (true) {
			switch (error.$) {
				case 0:
					var f = error.a;
					var err = error.b;
					var isSimple = function () {
						var _v1 = $elm$core$String$uncons(f);
						if (_v1.$ === 1) {
							return false;
						} else {
							var _v2 = _v1.a;
							var _char = _v2.a;
							var rest = _v2.b;
							return $elm$core$Char$isAlpha(_char) && A2($elm$core$String$all, $elm$core$Char$isAlphaNum, rest);
						}
					}();
					var fieldName = isSimple ? ('.' + f) : ('[\'' + (f + '\']'));
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, fieldName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 1:
					var i = error.a;
					var err = error.b;
					var indexName = '[' + ($elm$core$String$fromInt(i) + ']');
					var $temp$error = err,
						$temp$context = A2($elm$core$List$cons, indexName, context);
					error = $temp$error;
					context = $temp$context;
					continue errorToStringHelp;
				case 2:
					var errors = error.a;
					if (!errors.b) {
						return 'Ran into a Json.Decode.oneOf with no possibilities' + function () {
							if (!context.b) {
								return '!';
							} else {
								return ' at json' + A2(
									$elm$core$String$join,
									'',
									$elm$core$List$reverse(context));
							}
						}();
					} else {
						if (!errors.b.b) {
							var err = errors.a;
							var $temp$error = err,
								$temp$context = context;
							error = $temp$error;
							context = $temp$context;
							continue errorToStringHelp;
						} else {
							var starter = function () {
								if (!context.b) {
									return 'Json.Decode.oneOf';
								} else {
									return 'The Json.Decode.oneOf at json' + A2(
										$elm$core$String$join,
										'',
										$elm$core$List$reverse(context));
								}
							}();
							var introduction = starter + (' failed in the following ' + ($elm$core$String$fromInt(
								$elm$core$List$length(errors)) + ' ways:'));
							return A2(
								$elm$core$String$join,
								'\n\n',
								A2(
									$elm$core$List$cons,
									introduction,
									A2($elm$core$List$indexedMap, $elm$json$Json$Decode$errorOneOf, errors)));
						}
					}
				default:
					var msg = error.a;
					var json = error.b;
					var introduction = function () {
						if (!context.b) {
							return 'Problem with the given value:\n\n';
						} else {
							return 'Problem with the value at json' + (A2(
								$elm$core$String$join,
								'',
								$elm$core$List$reverse(context)) + ':\n\n    ');
						}
					}();
					return introduction + ($elm$json$Json$Decode$indent(
						A2($elm$json$Json$Encode$encode, 4, json)) + ('\n\n' + msg));
			}
		}
	});
var $elm$core$Array$branchFactor = 32;
var $elm$core$Array$Array_elm_builtin = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $elm$core$Elm$JsArray$empty = _JsArray_empty;
var $elm$core$Basics$ceiling = _Basics_ceiling;
var $elm$core$Basics$fdiv = _Basics_fdiv;
var $elm$core$Basics$logBase = F2(
	function (base, number) {
		return _Basics_log(number) / _Basics_log(base);
	});
var $elm$core$Basics$toFloat = _Basics_toFloat;
var $elm$core$Array$shiftStep = $elm$core$Basics$ceiling(
	A2($elm$core$Basics$logBase, 2, $elm$core$Array$branchFactor));
var $elm$core$Array$empty = A4($elm$core$Array$Array_elm_builtin, 0, $elm$core$Array$shiftStep, $elm$core$Elm$JsArray$empty, $elm$core$Elm$JsArray$empty);
var $elm$core$Elm$JsArray$initialize = _JsArray_initialize;
var $elm$core$Array$Leaf = function (a) {
	return {$: 1, a: a};
};
var $elm$core$Basics$apL = F2(
	function (f, x) {
		return f(x);
	});
var $elm$core$Basics$apR = F2(
	function (x, f) {
		return f(x);
	});
var $elm$core$Basics$eq = _Utils_equal;
var $elm$core$Basics$floor = _Basics_floor;
var $elm$core$Elm$JsArray$length = _JsArray_length;
var $elm$core$Basics$gt = _Utils_gt;
var $elm$core$Basics$max = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) > 0) ? x : y;
	});
var $elm$core$Basics$mul = _Basics_mul;
var $elm$core$Array$SubTree = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Elm$JsArray$initializeFromList = _JsArray_initializeFromList;
var $elm$core$Array$compressNodes = F2(
	function (nodes, acc) {
		compressNodes:
		while (true) {
			var _v0 = A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodes);
			var node = _v0.a;
			var remainingNodes = _v0.b;
			var newAcc = A2(
				$elm$core$List$cons,
				$elm$core$Array$SubTree(node),
				acc);
			if (!remainingNodes.b) {
				return $elm$core$List$reverse(newAcc);
			} else {
				var $temp$nodes = remainingNodes,
					$temp$acc = newAcc;
				nodes = $temp$nodes;
				acc = $temp$acc;
				continue compressNodes;
			}
		}
	});
var $elm$core$Tuple$first = function (_v0) {
	var x = _v0.a;
	return x;
};
var $elm$core$Array$treeFromBuilder = F2(
	function (nodeList, nodeListSize) {
		treeFromBuilder:
		while (true) {
			var newNodeSize = $elm$core$Basics$ceiling(nodeListSize / $elm$core$Array$branchFactor);
			if (newNodeSize === 1) {
				return A2($elm$core$Elm$JsArray$initializeFromList, $elm$core$Array$branchFactor, nodeList).a;
			} else {
				var $temp$nodeList = A2($elm$core$Array$compressNodes, nodeList, _List_Nil),
					$temp$nodeListSize = newNodeSize;
				nodeList = $temp$nodeList;
				nodeListSize = $temp$nodeListSize;
				continue treeFromBuilder;
			}
		}
	});
var $elm$core$Array$builderToArray = F2(
	function (reverseNodeList, builder) {
		if (!builder.g) {
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.i),
				$elm$core$Array$shiftStep,
				$elm$core$Elm$JsArray$empty,
				builder.i);
		} else {
			var treeLen = builder.g * $elm$core$Array$branchFactor;
			var depth = $elm$core$Basics$floor(
				A2($elm$core$Basics$logBase, $elm$core$Array$branchFactor, treeLen - 1));
			var correctNodeList = reverseNodeList ? $elm$core$List$reverse(builder.j) : builder.j;
			var tree = A2($elm$core$Array$treeFromBuilder, correctNodeList, builder.g);
			return A4(
				$elm$core$Array$Array_elm_builtin,
				$elm$core$Elm$JsArray$length(builder.i) + treeLen,
				A2($elm$core$Basics$max, 5, depth * $elm$core$Array$shiftStep),
				tree,
				builder.i);
		}
	});
var $elm$core$Basics$idiv = _Basics_idiv;
var $elm$core$Basics$lt = _Utils_lt;
var $elm$core$Array$initializeHelp = F5(
	function (fn, fromIndex, len, nodeList, tail) {
		initializeHelp:
		while (true) {
			if (fromIndex < 0) {
				return A2(
					$elm$core$Array$builderToArray,
					false,
					{j: nodeList, g: (len / $elm$core$Array$branchFactor) | 0, i: tail});
			} else {
				var leaf = $elm$core$Array$Leaf(
					A3($elm$core$Elm$JsArray$initialize, $elm$core$Array$branchFactor, fromIndex, fn));
				var $temp$fn = fn,
					$temp$fromIndex = fromIndex - $elm$core$Array$branchFactor,
					$temp$len = len,
					$temp$nodeList = A2($elm$core$List$cons, leaf, nodeList),
					$temp$tail = tail;
				fn = $temp$fn;
				fromIndex = $temp$fromIndex;
				len = $temp$len;
				nodeList = $temp$nodeList;
				tail = $temp$tail;
				continue initializeHelp;
			}
		}
	});
var $elm$core$Basics$remainderBy = _Basics_remainderBy;
var $elm$core$Array$initialize = F2(
	function (len, fn) {
		if (len <= 0) {
			return $elm$core$Array$empty;
		} else {
			var tailLen = len % $elm$core$Array$branchFactor;
			var tail = A3($elm$core$Elm$JsArray$initialize, tailLen, len - tailLen, fn);
			var initialFromIndex = (len - tailLen) - $elm$core$Array$branchFactor;
			return A5($elm$core$Array$initializeHelp, fn, initialFromIndex, len, _List_Nil, tail);
		}
	});
var $elm$core$Basics$True = 0;
var $elm$core$Result$isOk = function (result) {
	if (!result.$) {
		return true;
	} else {
		return false;
	}
};
var $elm$json$Json$Decode$map = _Json_map1;
var $elm$json$Json$Decode$map2 = _Json_map2;
var $elm$json$Json$Decode$succeed = _Json_succeed;
var $elm$virtual_dom$VirtualDom$toHandlerInt = function (handler) {
	switch (handler.$) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $elm$browser$Browser$External = function (a) {
	return {$: 1, a: a};
};
var $elm$browser$Browser$Internal = function (a) {
	return {$: 0, a: a};
};
var $elm$core$Basics$identity = function (x) {
	return x;
};
var $elm$browser$Browser$Dom$NotFound = $elm$core$Basics$identity;
var $elm$url$Url$Http = 0;
var $elm$url$Url$Https = 1;
var $elm$url$Url$Url = F6(
	function (protocol, host, port_, path, query, fragment) {
		return {bu: fragment, bI: host, ca: path, cj: port_, cm: protocol, co: query};
	});
var $elm$core$String$contains = _String_contains;
var $elm$core$String$length = _String_length;
var $elm$core$String$slice = _String_slice;
var $elm$core$String$dropLeft = F2(
	function (n, string) {
		return (n < 1) ? string : A3(
			$elm$core$String$slice,
			n,
			$elm$core$String$length(string),
			string);
	});
var $elm$core$String$indexes = _String_indexes;
var $elm$core$String$isEmpty = function (string) {
	return string === '';
};
var $elm$core$String$left = F2(
	function (n, string) {
		return (n < 1) ? '' : A3($elm$core$String$slice, 0, n, string);
	});
var $elm$core$String$toInt = _String_toInt;
var $elm$url$Url$chompBeforePath = F5(
	function (protocol, path, params, frag, str) {
		if ($elm$core$String$isEmpty(str) || A2($elm$core$String$contains, '@', str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, ':', str);
			if (!_v0.b) {
				return $elm$core$Maybe$Just(
					A6($elm$url$Url$Url, protocol, str, $elm$core$Maybe$Nothing, path, params, frag));
			} else {
				if (!_v0.b.b) {
					var i = _v0.a;
					var _v1 = $elm$core$String$toInt(
						A2($elm$core$String$dropLeft, i + 1, str));
					if (_v1.$ === 1) {
						return $elm$core$Maybe$Nothing;
					} else {
						var port_ = _v1;
						return $elm$core$Maybe$Just(
							A6(
								$elm$url$Url$Url,
								protocol,
								A2($elm$core$String$left, i, str),
								port_,
								path,
								params,
								frag));
					}
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}
		}
	});
var $elm$url$Url$chompBeforeQuery = F4(
	function (protocol, params, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '/', str);
			if (!_v0.b) {
				return A5($elm$url$Url$chompBeforePath, protocol, '/', params, frag, str);
			} else {
				var i = _v0.a;
				return A5(
					$elm$url$Url$chompBeforePath,
					protocol,
					A2($elm$core$String$dropLeft, i, str),
					params,
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompBeforeFragment = F3(
	function (protocol, frag, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '?', str);
			if (!_v0.b) {
				return A4($elm$url$Url$chompBeforeQuery, protocol, $elm$core$Maybe$Nothing, frag, str);
			} else {
				var i = _v0.a;
				return A4(
					$elm$url$Url$chompBeforeQuery,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					frag,
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$url$Url$chompAfterProtocol = F2(
	function (protocol, str) {
		if ($elm$core$String$isEmpty(str)) {
			return $elm$core$Maybe$Nothing;
		} else {
			var _v0 = A2($elm$core$String$indexes, '#', str);
			if (!_v0.b) {
				return A3($elm$url$Url$chompBeforeFragment, protocol, $elm$core$Maybe$Nothing, str);
			} else {
				var i = _v0.a;
				return A3(
					$elm$url$Url$chompBeforeFragment,
					protocol,
					$elm$core$Maybe$Just(
						A2($elm$core$String$dropLeft, i + 1, str)),
					A2($elm$core$String$left, i, str));
			}
		}
	});
var $elm$core$String$startsWith = _String_startsWith;
var $elm$url$Url$fromString = function (str) {
	return A2($elm$core$String$startsWith, 'http://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		0,
		A2($elm$core$String$dropLeft, 7, str)) : (A2($elm$core$String$startsWith, 'https://', str) ? A2(
		$elm$url$Url$chompAfterProtocol,
		1,
		A2($elm$core$String$dropLeft, 8, str)) : $elm$core$Maybe$Nothing);
};
var $elm$core$Basics$never = function (_v0) {
	never:
	while (true) {
		var nvr = _v0;
		var $temp$_v0 = nvr;
		_v0 = $temp$_v0;
		continue never;
	}
};
var $elm$core$Task$Perform = $elm$core$Basics$identity;
var $elm$core$Task$succeed = _Scheduler_succeed;
var $elm$core$Task$init = $elm$core$Task$succeed(0);
var $elm$core$List$foldrHelper = F4(
	function (fn, acc, ctr, ls) {
		if (!ls.b) {
			return acc;
		} else {
			var a = ls.a;
			var r1 = ls.b;
			if (!r1.b) {
				return A2(fn, a, acc);
			} else {
				var b = r1.a;
				var r2 = r1.b;
				if (!r2.b) {
					return A2(
						fn,
						a,
						A2(fn, b, acc));
				} else {
					var c = r2.a;
					var r3 = r2.b;
					if (!r3.b) {
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(fn, c, acc)));
					} else {
						var d = r3.a;
						var r4 = r3.b;
						var res = (ctr > 500) ? A3(
							$elm$core$List$foldl,
							fn,
							acc,
							$elm$core$List$reverse(r4)) : A4($elm$core$List$foldrHelper, fn, acc, ctr + 1, r4);
						return A2(
							fn,
							a,
							A2(
								fn,
								b,
								A2(
									fn,
									c,
									A2(fn, d, res))));
					}
				}
			}
		}
	});
var $elm$core$List$foldr = F3(
	function (fn, acc, ls) {
		return A4($elm$core$List$foldrHelper, fn, acc, 0, ls);
	});
var $elm$core$List$map = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, acc) {
					return A2(
						$elm$core$List$cons,
						f(x),
						acc);
				}),
			_List_Nil,
			xs);
	});
var $elm$core$Task$andThen = _Scheduler_andThen;
var $elm$core$Task$map = F2(
	function (func, taskA) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return $elm$core$Task$succeed(
					func(a));
			},
			taskA);
	});
var $elm$core$Task$map2 = F3(
	function (func, taskA, taskB) {
		return A2(
			$elm$core$Task$andThen,
			function (a) {
				return A2(
					$elm$core$Task$andThen,
					function (b) {
						return $elm$core$Task$succeed(
							A2(func, a, b));
					},
					taskB);
			},
			taskA);
	});
var $elm$core$Task$sequence = function (tasks) {
	return A3(
		$elm$core$List$foldr,
		$elm$core$Task$map2($elm$core$List$cons),
		$elm$core$Task$succeed(_List_Nil),
		tasks);
};
var $elm$core$Platform$sendToApp = _Platform_sendToApp;
var $elm$core$Task$spawnCmd = F2(
	function (router, _v0) {
		var task = _v0;
		return _Scheduler_spawn(
			A2(
				$elm$core$Task$andThen,
				$elm$core$Platform$sendToApp(router),
				task));
	});
var $elm$core$Task$onEffects = F3(
	function (router, commands, state) {
		return A2(
			$elm$core$Task$map,
			function (_v0) {
				return 0;
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Task$spawnCmd(router),
					commands)));
	});
var $elm$core$Task$onSelfMsg = F3(
	function (_v0, _v1, _v2) {
		return $elm$core$Task$succeed(0);
	});
var $elm$core$Task$cmdMap = F2(
	function (tagger, _v0) {
		var task = _v0;
		return A2($elm$core$Task$map, tagger, task);
	});
_Platform_effectManagers['Task'] = _Platform_createManager($elm$core$Task$init, $elm$core$Task$onEffects, $elm$core$Task$onSelfMsg, $elm$core$Task$cmdMap);
var $elm$core$Task$command = _Platform_leaf('Task');
var $elm$core$Task$perform = F2(
	function (toMessage, task) {
		return $elm$core$Task$command(
			A2($elm$core$Task$map, toMessage, task));
	});
var $elm$browser$Browser$element = _Browser_element;
var $elm$core$Platform$Cmd$batch = _Platform_batch;
var $elm$json$Json$Encode$null = _Json_encodeNull;
var $author$project$Ports$getServers = _Platform_outgoingPort(
	'getServers',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Ports$hasDefaultServer = _Platform_outgoingPort(
	'hasDefaultServer',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Model$AllSessions = 0;
var $elm$core$Dict$RBEmpty_elm_builtin = {$: -2};
var $elm$core$Dict$empty = $elm$core$Dict$RBEmpty_elm_builtin;
var $elm$core$Platform$Cmd$none = $elm$core$Platform$Cmd$batch(_List_Nil);
var $author$project$Model$init = _Utils_Tuple2(
	{a1: $elm$core$Maybe$Nothing, ba: false, bb: $elm$core$Maybe$Nothing, bk: $elm$core$Maybe$Nothing, dN: $elm$core$Maybe$Nothing, bG: false, R: true, b1: false, b2: $elm$core$Maybe$Nothing, cf: $elm$core$Maybe$Nothing, aP: $elm$core$Maybe$Nothing, cE: $elm$core$Maybe$Nothing, aQ: $elm$core$Dict$empty, cI: $elm$core$Maybe$Nothing, cJ: _List_Nil, cK: $elm$core$Maybe$Nothing, cM: 0, cV: false, cX: $elm$core$Maybe$Nothing, c5: $elm$core$Maybe$Nothing, dd: false, de: $elm$core$Maybe$Nothing},
	$elm$core$Platform$Cmd$none);
var $author$project$Main$init = function (_v0) {
	var _v1 = $author$project$Model$init;
	var model = _v1.a;
	var cmd = _v1.b;
	return _Utils_Tuple2(
		model,
		$elm$core$Platform$Cmd$batch(
			_List_fromArray(
				[
					cmd,
					$author$project$Ports$getServers(0),
					$author$project$Ports$hasDefaultServer(0)
				])));
};
var $author$project$Update$Admin$AddBotResult = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Msg$AdminMsg = function (a) {
	return {$: 14, a: a};
};
var $author$project$Update$MapViewer$AnimatedMapGenerated = function (a) {
	return {$: 19, a: a};
};
var $author$project$Update$Settings$AutoDownloadStarsSet = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Admin$ChangeApikeyResult = function (a) {
	return {$: 37, a: a};
};
var $author$project$Update$Server$DefaultServerAdded = function (a) {
	return {$: 7, a: a};
};
var $author$project$Msg$DragDropMsg = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$UI$EnableBrowserStarsSet = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$UI$EscapePressed = {$: 1};
var $author$project$Update$Sessions$GameStarted = F2(
	function (a, b) {
		return {$: 26, a: a, b: b};
	});
var $author$project$Update$MapViewer$GifSaved = function (a) {
	return {$: 21, a: a};
};
var $author$project$Update$Admin$GotApiKey = F2(
	function (a, b) {
		return {$: 41, a: a, b: b};
	});
var $author$project$Update$Settings$GotAppSettings = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Server$GotHasDefaultServer = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$TurnFiles$GotHasStarsExe = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Races$GotRaces = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Update$Server$GotServers = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$SessionDetail$GotUserProfiles = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Update$RaceBuilder$HabButtonTick = {$: 24};
var $author$project$Update$Sessions$HistoricBackupDownloaded = F2(
	function (a, b) {
		return {$: 33, a: a, b: b};
	});
var $author$project$Update$SessionDetail$InvitationAccepted = F2(
	function (a, b) {
		return {$: 13, a: a, b: b};
	});
var $author$project$Update$SessionDetail$InvitationDeclined = F2(
	function (a, b) {
		return {$: 15, a: a, b: b};
	});
var $author$project$Update$SessionDetail$InviteResult = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Update$TurnFiles$LaunchStarsResult = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$MapViewer$MapGenerated = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$MapViewer$MapSaved = function (a) {
	return {$: 14, a: a};
};
var $author$project$Msg$MapViewerMsg = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Sessions$MemberPromoted = F2(
	function (a, b) {
		return {$: 20, a: a, b: b};
	});
var $author$project$Update$DragDrop$MouseMoveWhileDragging = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Update$DragDrop$MouseUpEndDrag = {$: 4};
var $author$project$Update$Notifications$NotificationFileAccess = F3(
	function (a, b, c) {
		return {$: 9, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationInvitation = F3(
	function (a, b, c) {
		return {$: 4, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationOrderStatus = F3(
	function (a, b, c) {
		return {$: 8, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationPlayerRace = F3(
	function (a, b, c) {
		return {$: 7, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationRace = F3(
	function (a, b, c) {
		return {$: 5, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationRuleset = F3(
	function (a, b, c) {
		return {$: 6, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationSession = F3(
	function (a, b, c) {
		return {$: 3, a: a, b: b, c: c};
	});
var $author$project$Update$Notifications$NotificationTurnFailure = F3(
	function (a, b, c) {
		return {$: 10, a: a, b: b, c: c};
	});
var $author$project$Update$Settings$NtvdmChecked = function (a) {
	return {$: 13, a: a};
};
var $author$project$Update$Sessions$PlayerReadyResult = F2(
	function (a, b) {
		return {$: 24, a: a, b: b};
	});
var $author$project$Update$DragDrop$PlayersReordered = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Msg$RaceBuilderMsg = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$RaceBuilder$RaceBuilderSaved = function (a) {
	return {$: 45, a: a};
};
var $author$project$Update$RaceBuilder$RaceBuilderValidationReceived = function (a) {
	return {$: 40, a: a};
};
var $author$project$Update$Races$RaceDeleted = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Update$Races$RaceDownloaded = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$RaceBuilder$RaceFileLoaded = function (a) {
	return {$: 42, a: a};
};
var $author$project$Update$RaceBuilder$RaceTemplateLoaded = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Races$RaceUploaded = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Msg$RacesMsg = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Admin$RemoveBotResult = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Update$Admin$ResetApikeyResult = function (a) {
	return {$: 21, a: a};
};
var $author$project$Msg$RulesMsg = function (a) {
	return {$: 10, a: a};
};
var $author$project$Update$Rules$RulesSet = F2(
	function (a, b) {
		return {$: 30, a: a, b: b};
	});
var $author$project$Update$SessionDetail$SentInvitationCanceled = F2(
	function (a, b) {
		return {$: 17, a: a, b: b};
	});
var $author$project$Update$Server$ServerAdded = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$DragDrop$ServerDragEnd = {$: 10};
var $author$project$Update$DragDrop$ServerDragMove = function (a) {
	return {$: 7, a: a};
};
var $author$project$Msg$ServerMsg = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Server$ServerRemoved = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Server$ServerUpdated = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Settings$ServersDirSelected = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$DragDrop$ServersReordered = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Sessions$SessionArchived = F2(
	function (a, b) {
		return {$: 22, a: a, b: b};
	});
var $author$project$Update$Sessions$SessionBackupDownloaded = F2(
	function (a, b) {
		return {$: 30, a: a, b: b};
	});
var $author$project$Update$Sessions$SessionCreated = F2(
	function (a, b) {
		return {$: 12, a: a, b: b};
	});
var $author$project$Update$Sessions$SessionDeleted = F2(
	function (a, b) {
		return {$: 16, a: a, b: b};
	});
var $author$project$Msg$SessionDetailMsg = function (a) {
	return {$: 13, a: a};
};
var $author$project$Update$Sessions$SessionJoined = F2(
	function (a, b) {
		return {$: 14, a: a, b: b};
	});
var $author$project$Update$Sessions$SessionQuitResult = F2(
	function (a, b) {
		return {$: 18, a: a, b: b};
	});
var $author$project$Msg$SessionsMsg = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$Sessions$SessionsUpdated = function (a) {
	return {$: 27, a: a};
};
var $author$project$Msg$SettingsMsg = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Races$SetupRaceResult = F2(
	function (a, b) {
		return {$: 11, a: a, b: b};
	});
var $author$project$Update$Admin$SwitchToAIResult = F2(
	function (a, b) {
		return {$: 48, a: a, b: b};
	});
var $author$project$Update$Admin$SwitchToHumanResult = F2(
	function (a, b) {
		return {$: 50, a: a, b: b};
	});
var $author$project$Msg$TurnFilesMsg = function (a) {
	return {$: 8, a: a};
};
var $author$project$Msg$UIMsg = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Admin$UnblockTurnResult = F2(
	function (a, b) {
		return {$: 56, a: a, b: b};
	});
var $author$project$Update$Settings$UseWineSet = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$Settings$WineInstallChecked = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Settings$WinePrefixesDirSelected = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$UI$ZoomLevelSet = function (a) {
	return {$: 5, a: a};
};
var $elm$json$Json$Decode$value = _Json_decodeValue;
var $author$project$Ports$animatedMapGenerated = _Platform_incomingPort('animatedMapGenerated', $elm$json$Json$Decode$value);
var $author$project$Ports$apiKeyReceived = _Platform_incomingPort('apiKeyReceived', $elm$json$Json$Decode$value);
var $elm$json$Json$Decode$bool = _Json_decodeBool;
var $elm$json$Json$Decode$int = _Json_decodeInt;
var $NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$custom = $elm$json$Json$Decode$map2($elm$core$Basics$apR);
var $elm$json$Json$Decode$andThen = _Json_andThen;
var $elm$json$Json$Decode$field = _Json_decodeField;
var $elm$json$Json$Decode$at = F2(
	function (fields, decoder) {
		return A3($elm$core$List$foldr, $elm$json$Json$Decode$field, decoder, fields);
	});
var $elm$json$Json$Decode$decodeValue = _Json_run;
var $elm$json$Json$Decode$null = _Json_decodeNull;
var $elm$json$Json$Decode$oneOf = _Json_oneOf;
var $NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optionalDecoder = F3(
	function (path, valDecoder, fallback) {
		var nullOr = function (decoder) {
			return $elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						decoder,
						$elm$json$Json$Decode$null(fallback)
					]));
		};
		var handleResult = function (input) {
			var _v0 = A2(
				$elm$json$Json$Decode$decodeValue,
				A2($elm$json$Json$Decode$at, path, $elm$json$Json$Decode$value),
				input);
			if (!_v0.$) {
				var rawValue = _v0.a;
				var _v1 = A2(
					$elm$json$Json$Decode$decodeValue,
					nullOr(valDecoder),
					rawValue);
				if (!_v1.$) {
					var finalResult = _v1.a;
					return $elm$json$Json$Decode$succeed(finalResult);
				} else {
					return A2(
						$elm$json$Json$Decode$at,
						path,
						nullOr(valDecoder));
				}
			} else {
				return $elm$json$Json$Decode$succeed(fallback);
			}
		};
		return A2($elm$json$Json$Decode$andThen, handleResult, $elm$json$Json$Decode$value);
	});
var $NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional = F4(
	function (key, valDecoder, fallback, decoder) {
		return A2(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$custom,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optionalDecoder,
				_List_fromArray(
					[key]),
				valDecoder,
				fallback),
			decoder);
	});
var $NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required = F3(
	function (key, valDecoder, decoder) {
		return A2(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$custom,
			A2($elm$json$Json$Decode$field, key, valDecoder),
			decoder);
	});
var $elm$json$Json$Decode$string = _Json_decodeString;
var $author$project$Api$Decode$appSettings = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'enableBrowserStars',
	$elm$json$Json$Decode$bool,
	false,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'validWineInstall',
		$elm$json$Json$Decode$bool,
		false,
		A4(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
			'winePrefixesDir',
			$elm$json$Json$Decode$string,
			'~/.config/astrum/wine_prefixes',
			A4(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
				'useWine',
				$elm$json$Json$Decode$bool,
				false,
				A4(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
					'zoomLevel',
					$elm$json$Json$Decode$int,
					100,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'autoDownloadStars',
						$elm$json$Json$Decode$bool,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'serversDir',
							$elm$json$Json$Decode$string,
							$elm$json$Json$Decode$succeed(
								F7(
									function (sd, ads, zl, uw, wpd, vwi, ebs) {
										return {dk: ads, dL: ebs, fi: sd, fN: uw, fR: vwi, f9: wpd, gd: zl};
									})))))))));
var $author$project$Ports$appSettingsReceived = _Platform_incomingPort('appSettingsReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$approveRegistrationResult = _Platform_incomingPort('approveRegistrationResult', $elm$json$Json$Decode$value);
var $author$project$Ports$archivedSessionsReceived = _Platform_incomingPort('archivedSessionsReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$autoDownloadStarsSet = _Platform_incomingPort('autoDownloadStarsSet', $elm$json$Json$Decode$value);
var $elm$core$Platform$Sub$batch = _Platform_batch;
var $author$project$Ports$botPlayerAdded = _Platform_incomingPort('botPlayerAdded', $elm$json$Json$Decode$value);
var $author$project$Ports$botPlayerRemoved = _Platform_incomingPort('botPlayerRemoved', $elm$json$Json$Decode$value);
var $author$project$Ports$changeApikeyResult = _Platform_incomingPort('changeApikeyResult', $elm$json$Json$Decode$value);
var $elm$core$Basics$composeL = F3(
	function (g, f, x) {
		return g(
			f(x));
	});
var $author$project$Ports$connectResult = _Platform_incomingPort('connectResult', $elm$json$Json$Decode$value);
var $author$project$Ports$connectionChanged = _Platform_incomingPort('connectionChanged', $elm$json$Json$Decode$value);
var $author$project$Ports$createUserResult = _Platform_incomingPort('createUserResult', $elm$json$Json$Decode$value);
var $author$project$Update$Admin$ApproveRegistrationResult = F2(
	function (a, b) {
		return {$: 29, a: a, b: b};
	});
var $elm$core$Tuple$pair = F2(
	function (a, b) {
		return _Utils_Tuple2(a, b);
	});
var $author$project$Subscriptions$decodeApproveRegistrationResult = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $elm$json$Json$Decode$string)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AdminMsg(
			A2($author$project$Update$Admin$ApproveRegistrationResult, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A2(
				$author$project$Update$Admin$ApproveRegistrationResult,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Sessions$GotArchivedSessions = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $elm$json$Json$Decode$list = _Json_decodeList;
var $author$project$Api$Session$Pending = 0;
var $author$project$Api$Session$Session = F9(
	function (id, name, isPublic, members, managers, state, rulesIsSet, players, pendingInvitation) {
		return {d9: id, ej: isPublic, ep: managers, er: members, ey: name, eQ: pendingInvitation, eT: players, fe: rulesIsSet, aT: state};
	});
var $author$project$Api$Session$SessionPlayer = F6(
	function (id, userProfileId, ready, playerOrder, isBot, botRaceName) {
		return {dp: botRaceName, d9: id, eg: isBot, eS: playerOrder, e1: ready, fP: userProfileId};
	});
var $elm$json$Json$Decode$maybe = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder),
				$elm$json$Json$Decode$succeed($elm$core$Maybe$Nothing)
			]));
};
var $author$project$Api$Decode$sessionPlayer = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'botRaceName',
	$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string),
	$elm$core$Maybe$Nothing,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'isBot',
		$elm$json$Json$Decode$bool,
		false,
		A4(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
			'playerOrder',
			$elm$json$Json$Decode$int,
			0,
			A4(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
				'ready',
				$elm$json$Json$Decode$bool,
				false,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'userProfileId',
					$elm$json$Json$Decode$string,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'id',
						$elm$json$Json$Decode$string,
						$elm$json$Json$Decode$succeed($author$project$Api$Session$SessionPlayer)))))));
var $author$project$Api$Session$Archived = 2;
var $author$project$Api$Session$Started = 1;
var $author$project$Api$Decode$sessionState = A2(
	$elm$json$Json$Decode$andThen,
	function (str) {
		switch (str) {
			case 'pending':
				return $elm$json$Json$Decode$succeed(0);
			case 'started':
				return $elm$json$Json$Decode$succeed(1);
			case 'archived':
				return $elm$json$Json$Decode$succeed(2);
			default:
				return $elm$json$Json$Decode$succeed(0);
		}
	},
	$elm$json$Json$Decode$string);
var $author$project$Api$Decode$session = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'pending_invitation',
	$elm$json$Json$Decode$bool,
	false,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'players',
		$elm$json$Json$Decode$list($author$project$Api$Decode$sessionPlayer),
		_List_Nil,
		A4(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
			'rulesIsSet',
			$elm$json$Json$Decode$bool,
			false,
			A4(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
				'state',
				$author$project$Api$Decode$sessionState,
				0,
				A4(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
					'managers',
					$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
					_List_Nil,
					A4(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
						'members',
						$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
						_List_Nil,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'isPublic',
							$elm$json$Json$Decode$bool,
							A3(
								$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
								'name',
								$elm$json$Json$Decode$string,
								A3(
									$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
									'id',
									$elm$json$Json$Decode$string,
									$elm$json$Json$Decode$succeed($author$project$Api$Session$Session))))))))));
var $author$project$Api$Decode$sessionList = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			$elm$json$Json$Decode$list($author$project$Api$Decode$session),
			$elm$json$Json$Decode$null(_List_Nil)
		]));
var $author$project$Subscriptions$decodeArchivedSessionsReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$sessionList)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$SessionsMsg(
			A2($author$project$Update$Sessions$GotArchivedSessions, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$SessionsMsg(
			A2(
				$author$project$Update$Sessions$GotArchivedSessions,
				'',
				$elm$core$Result$Err(
					'Failed to decode archived sessions response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Msg$AuthMsg = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Auth$ConnectResult = F2(
	function (a, b) {
		return {$: 9, a: a, b: b};
	});
var $elm$json$Json$Decode$map4 = _Json_map4;
var $author$project$Subscriptions$decodeConnectResult = function (value) {
	var connectInfoDecoder = A5(
		$elm$json$Json$Decode$map4,
		F4(
			function (u, i, m, s) {
				return {ei: m, fg: s, fO: i, aX: u};
			}),
		A2($elm$json$Json$Decode$field, 'username', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'userId', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'isManager', $elm$json$Json$Decode$bool),
					$elm$json$Json$Decode$succeed(false)
				])),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2($elm$json$Json$Decode$field, 'serialKey', $elm$json$Json$Decode$string),
					$elm$json$Json$Decode$succeed('')
				])));
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', connectInfoDecoder)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AuthMsg(
			A2($author$project$Update$Auth$ConnectResult, serverUrl, result));
	} else {
		var err = _v0.a;
		var _v2 = A2(
			$elm$json$Json$Decode$decodeValue,
			A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string),
			value);
		if (!_v2.$) {
			var errorMsg = _v2.a;
			return $author$project$Msg$AuthMsg(
				A2(
					$author$project$Update$Auth$ConnectResult,
					'',
					$elm$core$Result$Err(errorMsg)));
		} else {
			return $author$project$Msg$AuthMsg(
				A2(
					$author$project$Update$Auth$ConnectResult,
					'',
					$elm$core$Result$Err(
						$elm$json$Json$Decode$errorToString(err))));
		}
	}
};
var $author$project$Update$Notifications$ConnectionChanged = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Msg$NoOp = {$: 0};
var $author$project$Msg$NotificationsMsg = function (a) {
	return {$: 7, a: a};
};
var $author$project$Subscriptions$decodeConnectionChanged = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$author$project$Update$Notifications$ConnectionChanged,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'connected', $elm$json$Json$Decode$bool));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var msg = _v0.a;
		return $author$project$Msg$NotificationsMsg(msg);
	} else {
		return $author$project$Msg$NoOp;
	}
};
var $author$project$Update$Admin$CreateUserResult = F2(
	function (a, b) {
		return {$: 13, a: a, b: b};
	});
var $elm$json$Json$Decode$map3 = _Json_map3;
var $author$project$Subscriptions$decodeCreateUserResult = function (value) {
	var userDecoder = A4(
		$elm$json$Json$Decode$map3,
		F3(
			function (id, nickname, email) {
				return {dK: email, d9: id, b$: nickname};
			}),
		A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'nickname', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'email', $elm$json$Json$Decode$string));
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', userDecoder)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AdminMsg(
			A2($author$project$Update$Admin$CreateUserResult, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A2(
				$author$project$Update$Admin$CreateUserResult,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Admin$DeleteUserResult = F2(
	function (a, b) {
		return {$: 17, a: a, b: b};
	});
var $author$project$Subscriptions$decodeDeleteUserResult = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2(
						$elm$json$Json$Decode$field,
						'ok',
						$elm$json$Json$Decode$succeed(0))),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AdminMsg(
			A2($author$project$Update$Admin$DeleteUserResult, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A2(
				$author$project$Update$Admin$DeleteUserResult,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Auth$DisconnectResult = F2(
	function (a, b) {
		return {$: 12, a: a, b: b};
	});
var $author$project$Subscriptions$decodeDisconnectResult = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2(
						$elm$json$Json$Decode$field,
						'ok',
						$elm$json$Json$Decode$succeed(0))),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AuthMsg(
			A2($author$project$Update$Auth$DisconnectResult, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AuthMsg(
			A2(
				$author$project$Update$Auth$DisconnectResult,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Sessions$GotFileAccesses = F3(
	function (a, b, c) {
		return {$: 31, a: a, b: b, c: c};
	});
var $author$project$Api$FileAccess$FileAccess = F4(
	function (nickname, year, allYears, date) {
		return {a0: allYears, bf: date, b$: nickname, df: year};
	});
var $author$project$Api$Decode$fileAccessList = $elm$json$Json$Decode$list(
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'date',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'allYears',
			$elm$json$Json$Decode$bool,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'year',
				$elm$json$Json$Decode$int,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'nickname',
					$elm$json$Json$Decode$string,
					$elm$json$Json$Decode$succeed($author$project$Api$FileAccess$FileAccess))))));
var $author$project$Subscriptions$decodeFileAccessesResult = function (value) {
	var decoder = A4(
		$elm$json$Json$Decode$map3,
		$author$project$Update$Sessions$GotFileAccesses,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$fileAccessList)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var msg = _v0.a;
		return $author$project$Msg$SessionsMsg(msg);
	} else {
		return $author$project$Msg$NoOp;
	}
};
var $author$project$Update$SessionDetail$GotInvitations = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $author$project$Api$Invitation$Invitation = F7(
	function (id, sessionId, sessionName, userProfileId, inviterId, inviterNickname, inviteeNickname) {
		return {d9: id, ec: inviteeNickname, ed: inviterId, ee: inviterNickname, fk: sessionId, fl: sessionName, fP: userProfileId};
	});
var $author$project$Api$Decode$invitation = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'inviteeNickname',
	$elm$json$Json$Decode$string,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'inviterNickname',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'inviterId',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'userProfileId',
				$elm$json$Json$Decode$string,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'sessionName',
					$elm$json$Json$Decode$string,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'sessionId',
						$elm$json$Json$Decode$string,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'id',
							$elm$json$Json$Decode$string,
							$elm$json$Json$Decode$succeed($author$project$Api$Invitation$Invitation))))))));
var $author$project$Api$Decode$invitationList = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			$elm$json$Json$Decode$list($author$project$Api$Decode$invitation),
			$elm$json$Json$Decode$null(_List_Nil)
		]));
var $author$project$Subscriptions$decodeInvitationsReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$invitationList)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$SessionDetailMsg(
			A2($author$project$Update$SessionDetail$GotInvitations, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$SessionDetailMsg(
			A2(
				$author$project$Update$SessionDetail$GotInvitations,
				'',
				$elm$core$Result$Err(
					'Failed to decode invitations response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$TurnFiles$GotLatestTurn = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Api$TurnFiles$TurnFiles = F4(
	function (sessionId, year, universe, turn) {
		return {fk: sessionId, fH: turn, fJ: universe, df: year};
	});
var $author$project$Api$Decode$turnFiles = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'turn',
	$elm$json$Json$Decode$string,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'universe',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'year',
			$elm$json$Json$Decode$int,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'sessionId',
				$elm$json$Json$Decode$string,
				$elm$json$Json$Decode$succeed($author$project$Api$TurnFiles$TurnFiles)))));
var $author$project$Subscriptions$decodeLatestTurnReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$turnFiles)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$TurnFilesMsg(
			A2($author$project$Update$TurnFiles$GotLatestTurn, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$TurnFilesMsg(
			A2(
				$author$project$Update$TurnFiles$GotLatestTurn,
				'',
				$elm$core$Result$Err(
					'Failed to decode latest turn response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Subscriptions$decodeNotification = F2(
	function (toMsg, value) {
		var decoder = A4(
			$elm$json$Json$Decode$map3,
			toMsg,
			A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
			A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
			A2($elm$json$Json$Decode$field, 'action', $elm$json$Json$Decode$string));
		var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
		if (!_v0.$) {
			var msg = _v0.a;
			return $author$project$Msg$NotificationsMsg(msg);
		} else {
			return $author$project$Msg$NoOp;
		}
	});
var $author$project$Update$Notifications$OrderConflictReceived = F3(
	function (a, b, c) {
		return {$: 1, a: a, b: b, c: c};
	});
var $author$project$Subscriptions$decodeOrderConflict = function (value) {
	var decoder = A4(
		$elm$json$Json$Decode$map3,
		$author$project$Update$Notifications$OrderConflictReceived,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'year', $elm$json$Json$Decode$int));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var msg = _v0.a;
		return $author$project$Msg$NotificationsMsg(msg);
	} else {
		return $author$project$Msg$NoOp;
	}
};
var $author$project$Update$TurnFiles$GotOrdersStatus = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Api$OrdersStatus$OrdersStatus = F3(
	function (sessionId, pendingYear, players) {
		return {eR: pendingYear, eT: players, fk: sessionId};
	});
var $author$project$Api$OrdersStatus$PlayerOrderStatus = F4(
	function (playerOrder, nickname, isBot, submitted) {
		return {eg: isBot, b$: nickname, eS: playerOrder, fx: submitted};
	});
var $author$project$Api$Decode$playerOrderStatus = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'submitted',
	$elm$json$Json$Decode$bool,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'isBot',
		$elm$json$Json$Decode$bool,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'nickname',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'playerOrder',
				$elm$json$Json$Decode$int,
				$elm$json$Json$Decode$succeed($author$project$Api$OrdersStatus$PlayerOrderStatus)))));
var $author$project$Api$Decode$ordersStatus = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'players',
	$elm$json$Json$Decode$list($author$project$Api$Decode$playerOrderStatus),
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'pendingYear',
		$elm$json$Json$Decode$int,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'sessionId',
			$elm$json$Json$Decode$string,
			$elm$json$Json$Decode$succeed($author$project$Api$OrdersStatus$OrdersStatus))));
var $author$project$Subscriptions$decodeOrdersStatusReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$ordersStatus)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$TurnFilesMsg(
			A2($author$project$Update$TurnFiles$GotOrdersStatus, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$TurnFilesMsg(
			A2(
				$author$project$Update$TurnFiles$GotOrdersStatus,
				'',
				$elm$core$Result$Err(
					'Failed to decode orders status response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Notifications$NotificationPendingRegistration = F5(
	function (a, b, c, d, e) {
		return {$: 11, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$json$Json$Decode$map5 = _Json_map5;
var $elm$json$Json$Decode$nullable = function (decoder) {
	return $elm$json$Json$Decode$oneOf(
		_List_fromArray(
			[
				$elm$json$Json$Decode$null($elm$core$Maybe$Nothing),
				A2($elm$json$Json$Decode$map, $elm$core$Maybe$Just, decoder)
			]));
};
var $author$project$Subscriptions$decodePendingRegistrationNotification = function (value) {
	var decoder = A6(
		$elm$json$Json$Decode$map5,
		$author$project$Update$Notifications$NotificationPendingRegistration,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'action', $elm$json$Json$Decode$string),
		A2(
			$elm$json$Json$Decode$field,
			'userProfileId',
			$elm$json$Json$Decode$nullable($elm$json$Json$Decode$string)),
		A2(
			$elm$json$Json$Decode$field,
			'nickname',
			$elm$json$Json$Decode$nullable($elm$json$Json$Decode$string)));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var msg = _v0.a;
		return $author$project$Msg$NotificationsMsg(msg);
	} else {
		return $author$project$Msg$NoOp;
	}
};
var $author$project$Update$Admin$GotPendingRegistrations = F2(
	function (a, b) {
		return {$: 23, a: a, b: b};
	});
var $author$project$Subscriptions$decodePendingRegistrationsReceived = function (value) {
	var userDecoder = A5(
		$elm$json$Json$Decode$map4,
		F4(
			function (id, nickname, email, message) {
				return {dK: email, d9: id, bU: message, b$: nickname};
			}),
		A2($elm$json$Json$Decode$field, 'id', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'nickname', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'email', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$maybe(
			A2($elm$json$Json$Decode$field, 'message', $elm$json$Json$Decode$string)));
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2(
						$elm$json$Json$Decode$field,
						'ok',
						$elm$json$Json$Decode$list(userDecoder))),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AdminMsg(
			A2($author$project$Update$Admin$GotPendingRegistrations, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A2(
				$author$project$Update$Admin$GotPendingRegistrations,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Admin$GotPlayerControl = F3(
	function (a, b, c) {
		return {$: 51, a: a, b: b, c: c};
	});
var $author$project$Api$PlayerControl$PlayerControlStatus = F6(
	function (playerOrder, userProfileId, nickname, isBot, aiControlType, controlStatus) {
		return {di: aiControlType, dw: controlStatus, eg: isBot, b$: nickname, eS: playerOrder, fP: userProfileId};
	});
var $author$project$Api$PlayerControl$AI = 1;
var $author$project$Api$PlayerControl$Human = 0;
var $author$project$Api$PlayerControl$controlStatusFromString = function (str) {
	if (str === 'ai') {
		return 1;
	} else {
		return 0;
	}
};
var $author$project$Api$Decode$controlStatusDecoder = A2($elm$json$Json$Decode$map, $author$project$Api$PlayerControl$controlStatusFromString, $elm$json$Json$Decode$string);
var $author$project$Api$Decode$playerControlStatus = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'controlStatus',
	$author$project$Api$Decode$controlStatusDecoder,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'aiControlType',
		$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string),
		$elm$core$Maybe$Nothing,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'isBot',
			$elm$json$Json$Decode$bool,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'nickname',
				$elm$json$Json$Decode$string,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'userProfileId',
					$elm$json$Json$Decode$string,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'playerOrder',
						$elm$json$Json$Decode$int,
						$elm$json$Json$Decode$succeed($author$project$Api$PlayerControl$PlayerControlStatus)))))));
var $author$project$Api$Decode$playerControlStatusList = $elm$json$Json$Decode$list($author$project$Api$Decode$playerControlStatus);
var $author$project$Subscriptions$decodePlayerControlResult = function (value) {
	var decoder = A4(
		$elm$json$Json$Decode$map3,
		F3(
			function (serverUrl, sessionId, result) {
				return _Utils_Tuple3(serverUrl, sessionId, result);
			}),
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$playerControlStatusList)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var sessionId = _v1.b;
		var result = _v1.c;
		return $author$project$Msg$AdminMsg(
			A3($author$project$Update$Admin$GotPlayerControl, serverUrl, sessionId, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A3(
				$author$project$Update$Admin$GotPlayerControl,
				'',
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Auth$RegisterResult = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $author$project$Subscriptions$decodeRegisterResult = function (value) {
	var registrationResultDecoder = A4(
		$elm$json$Json$Decode$map3,
		F3(
			function (userId, nickname, pending) {
				return {b$: nickname, cb: pending, fO: userId};
			}),
		A2($elm$json$Json$Decode$field, 'userId', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'nickname', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'pending', $elm$json$Json$Decode$bool));
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', registrationResultDecoder)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AuthMsg(
			A2($author$project$Update$Auth$RegisterResult, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AuthMsg(
			A2(
				$author$project$Update$Auth$RegisterResult,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Admin$RejectRegistrationResult = F2(
	function (a, b) {
		return {$: 33, a: a, b: b};
	});
var $author$project$Subscriptions$decodeRejectRegistrationResult = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2(
						$elm$json$Json$Decode$field,
						'ok',
						$elm$json$Json$Decode$succeed(0))),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$AdminMsg(
			A2($author$project$Update$Admin$RejectRegistrationResult, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A2(
				$author$project$Update$Admin$RejectRegistrationResult,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Subscriptions$decodeResult = F3(
	function (valueDecoder, toMsg, value) {
		var resultDecoder = $elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', valueDecoder)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				]));
		var _v0 = A2($elm$json$Json$Decode$decodeValue, resultDecoder, value);
		if (!_v0.$) {
			var result = _v0.a;
			return toMsg(result);
		} else {
			var err = _v0.a;
			return toMsg(
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err)));
		}
	});
var $author$project$Subscriptions$decodeResultWithServerUrl = F3(
	function (valueDecoder, toMsg, value) {
		var decoder = A3(
			$elm$json$Json$Decode$map2,
			$elm$core$Tuple$pair,
			A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
			$elm$json$Json$Decode$oneOf(
				_List_fromArray(
					[
						A2(
						$elm$json$Json$Decode$map,
						$elm$core$Result$Ok,
						A2($elm$json$Json$Decode$field, 'ok', valueDecoder)),
						A2(
						$elm$json$Json$Decode$map,
						$elm$core$Result$Err,
						A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
					])));
		var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
		if (!_v0.$) {
			var _v1 = _v0.a;
			var serverUrl = _v1.a;
			var result = _v1.b;
			return A2(toMsg, serverUrl, result);
		} else {
			var err = _v0.a;
			return A2(
				toMsg,
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err)));
		}
	});
var $author$project$Update$Rules$GotRules = F3(
	function (a, b, c) {
		return {$: 1, a: a, b: b, c: c};
	});
var $author$project$Api$StartingDistance$Moderate = 1;
var $author$project$Api$Density$Normal = 1;
var $author$project$Api$Rules$Rules = function (universeSize) {
	return function (density) {
		return function (startingDistance) {
			return function (randomSeed) {
				return function (maximumMinerals) {
					return function (slowerTechAdvances) {
						return function (acceleratedBbsPlay) {
							return function (noRandomEvents) {
								return function (computerPlayersFormAlliances) {
									return function (publicPlayerScores) {
										return function (galaxyClumping) {
											return function (vcOwnsPercentOfPlanets) {
												return function (vcOwnsPercentOfPlanetsValue) {
													return function (vcAttainTechInFields) {
														return function (vcAttainTechInFieldsTechValue) {
															return function (vcAttainTechInFieldsFieldsValue) {
																return function (vcExceedScoreOf) {
																	return function (vcExceedScoreOfValue) {
																		return function (vcExceedNextPlayerScoreBy) {
																			return function (vcExceedNextPlayerScoreByValue) {
																				return function (vcHasProductionCapacityOf) {
																					return function (vcHasProductionCapacityOfValue) {
																						return function (vcOwnsCapitalShips) {
																							return function (vcOwnsCapitalShipsValue) {
																								return function (vcHaveHighestScoreAfterYears) {
																									return function (vcHaveHighestScoreAfterYearsValue) {
																										return function (vcWinnerMustMeet) {
																											return function (vcMinYearsBeforeWinner) {
																												return {dg: acceleratedBbsPlay, dv: computerPlayersFormAlliances, dz: density, dY: galaxyClumping, eq: maximumMinerals, eC: noRandomEvents, eX: publicPlayerScores, e0: randomSeed, fv: slowerTechAdvances, fw: startingDistance, fK: universeSize, fS: vcAttainTechInFields, fT: vcAttainTechInFieldsFieldsValue, fU: vcAttainTechInFieldsTechValue, fV: vcExceedNextPlayerScoreBy, fW: vcExceedNextPlayerScoreByValue, fX: vcExceedScoreOf, fY: vcExceedScoreOfValue, fZ: vcHasProductionCapacityOf, f_: vcHasProductionCapacityOfValue, f$: vcHaveHighestScoreAfterYears, f0: vcHaveHighestScoreAfterYearsValue, f1: vcMinYearsBeforeWinner, f2: vcOwnsCapitalShips, f3: vcOwnsCapitalShipsValue, f4: vcOwnsPercentOfPlanets, f5: vcOwnsPercentOfPlanetsValue, f6: vcWinnerMustMeet};
																											};
																										};
																									};
																								};
																							};
																						};
																					};
																				};
																			};
																		};
																	};
																};
															};
														};
													};
												};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Api$UniverseSize$Small = 1;
var $elm$json$Json$Decode$fail = _Json_fail;
var $author$project$Api$Density$Dense = 2;
var $author$project$Api$Density$Packed = 3;
var $author$project$Api$Density$Sparse = 0;
var $author$project$Api$Density$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$densityDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$Density$fromInt(n);
		if (!_v0.$) {
			var d = _v0.a;
			return $elm$json$Json$Decode$succeed(d);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid density: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$StartingDistance$Close = 0;
var $author$project$Api$StartingDistance$Distant = 3;
var $author$project$Api$StartingDistance$Farther = 2;
var $author$project$Api$StartingDistance$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$startingDistanceDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$StartingDistance$fromInt(n);
		if (!_v0.$) {
			var d = _v0.a;
			return $elm$json$Json$Decode$succeed(d);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid starting distance: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$UniverseSize$Huge = 4;
var $author$project$Api$UniverseSize$Large = 3;
var $author$project$Api$UniverseSize$Medium = 2;
var $author$project$Api$UniverseSize$Tiny = 0;
var $author$project$Api$UniverseSize$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		case 4:
			return $elm$core$Maybe$Just(4);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$universeSizeDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$UniverseSize$fromInt(n);
		if (!_v0.$) {
			var size = _v0.a;
			return $elm$json$Json$Decode$succeed(size);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid universe size: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$Decode$rules = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'vcMinYearsBeforeWinner',
	$elm$json$Json$Decode$int,
	50,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'vcWinnerMustMeet',
		$elm$json$Json$Decode$int,
		1,
		A4(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
			'vcHaveHighestScoreAfterYearsValue',
			$elm$json$Json$Decode$int,
			100,
			A4(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
				'vcHaveHighestScoreAfterYears',
				$elm$json$Json$Decode$bool,
				false,
				A4(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
					'vcOwnsCapitalShipsValue',
					$elm$json$Json$Decode$int,
					100,
					A4(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
						'vcOwnsCapitalShips',
						$elm$json$Json$Decode$bool,
						false,
						A4(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
							'vcHasProductionCapacityOfValue',
							$elm$json$Json$Decode$int,
							100,
							A4(
								$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
								'vcHasProductionCapacityOf',
								$elm$json$Json$Decode$bool,
								false,
								A4(
									$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
									'vcExceedNextPlayerScoreByValue',
									$elm$json$Json$Decode$int,
									100,
									A4(
										$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
										'vcExceedNextPlayerScoreBy',
										$elm$json$Json$Decode$bool,
										true,
										A4(
											$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
											'vcExceedScoreOfValue',
											$elm$json$Json$Decode$int,
											11000,
											A4(
												$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
												'vcExceedScoreOf',
												$elm$json$Json$Decode$bool,
												false,
												A4(
													$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
													'vcAttainTechInFieldsFieldsValue',
													$elm$json$Json$Decode$int,
													4,
													A4(
														$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
														'vcAttainTechInFieldsTechValue',
														$elm$json$Json$Decode$int,
														22,
														A4(
															$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
															'vcAttainTechInFields',
															$elm$json$Json$Decode$bool,
															true,
															A4(
																$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																'vcOwnsPercentOfPlanetsValue',
																$elm$json$Json$Decode$int,
																60,
																A4(
																	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																	'vcOwnsPercentOfPlanets',
																	$elm$json$Json$Decode$bool,
																	true,
																	A4(
																		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																		'galaxyClumping',
																		$elm$json$Json$Decode$bool,
																		false,
																		A4(
																			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																			'publicPlayerScores',
																			$elm$json$Json$Decode$bool,
																			false,
																			A4(
																				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																				'computerPlayersFormAlliances',
																				$elm$json$Json$Decode$bool,
																				false,
																				A4(
																					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																					'noRandomEvents',
																					$elm$json$Json$Decode$bool,
																					false,
																					A4(
																						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																						'acceleratedBbsPlay',
																						$elm$json$Json$Decode$bool,
																						false,
																						A4(
																							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																							'slowerTechAdvances',
																							$elm$json$Json$Decode$bool,
																							false,
																							A4(
																								$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																								'maximumMinerals',
																								$elm$json$Json$Decode$bool,
																								false,
																								A4(
																									$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																									'randomSeed',
																									$elm$json$Json$Decode$maybe($elm$json$Json$Decode$int),
																									$elm$core$Maybe$Nothing,
																									A4(
																										$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																										'startingDistance',
																										$author$project$Api$Decode$startingDistanceDecoder,
																										1,
																										A4(
																											$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																											'density',
																											$author$project$Api$Decode$densityDecoder,
																											1,
																											A4(
																												$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																												'universeSize',
																												$author$project$Api$Decode$universeSizeDecoder,
																												1,
																												$elm$json$Json$Decode$succeed($author$project$Api$Rules$Rules)))))))))))))))))))))))))))));
var $author$project$Subscriptions$decodeRulesReceived = function (value) {
	var decoder = A4(
		$elm$json$Json$Decode$map3,
		F3(
			function (serverUrl, sessionId, result) {
				return _Utils_Tuple3(serverUrl, sessionId, result);
			}),
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$rules)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var sessionId = _v1.b;
		var result = _v1.c;
		return $author$project$Msg$RulesMsg(
			A3($author$project$Update$Rules$GotRules, serverUrl, sessionId, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$RulesMsg(
			A3(
				$author$project$Update$Rules$GotRules,
				'',
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$SessionDetail$GotSentInvitations = F2(
	function (a, b) {
		return {$: 11, a: a, b: b};
	});
var $author$project$Subscriptions$decodeSentInvitationsReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$invitationList)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$SessionDetailMsg(
			A2($author$project$Update$SessionDetail$GotSentInvitations, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$SessionDetailMsg(
			A2(
				$author$project$Update$SessionDetail$GotSentInvitations,
				'',
				$elm$core$Result$Err(
					'Failed to decode sent invitations response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Races$GotSessionPlayerRace = F3(
	function (a, b, c) {
		return {$: 13, a: a, b: b, c: c};
	});
var $author$project$Api$Race$Race = F4(
	function (id, userId, nameSingular, namePlural) {
		return {d9: id, ez: namePlural, eA: nameSingular, fO: userId};
	});
var $author$project$Api$Decode$race = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'namePlural',
	$elm$json$Json$Decode$string,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'nameSingular',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'userId',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'id',
				$elm$json$Json$Decode$string,
				$elm$json$Json$Decode$succeed($author$project$Api$Race$Race)))));
var $author$project$Subscriptions$decodeSessionPlayerRace = function (value) {
	var decoder = A4(
		$elm$json$Json$Decode$map3,
		F3(
			function (serverUrl, sessionId, result) {
				return _Utils_Tuple3(serverUrl, sessionId, result);
			}),
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$race)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var sessionId = _v1.b;
		var result = _v1.c;
		return $author$project$Msg$RacesMsg(
			A3($author$project$Update$Races$GotSessionPlayerRace, serverUrl, sessionId, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$RacesMsg(
			A3(
				$author$project$Update$Races$GotSessionPlayerRace,
				'',
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Sessions$GotSession = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Subscriptions$decodeSessionReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$session)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$SessionsMsg(
			A2($author$project$Update$Sessions$GotSession, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$SessionsMsg(
			A2(
				$author$project$Update$Sessions$GotSession,
				'',
				$elm$core$Result$Err(
					'Failed to decode session response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Notifications$NotificationSessionTurn = F4(
	function (a, b, c, d) {
		return {$: 2, a: a, b: b, c: c, d: d};
	});
var $author$project$Subscriptions$decodeSessionTurnNotification = function (value) {
	var decoder = A5(
		$elm$json$Json$Decode$map4,
		$author$project$Update$Notifications$NotificationSessionTurn,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'action', $elm$json$Json$Decode$string),
		A2(
			$elm$json$Json$Decode$field,
			'year',
			$elm$json$Json$Decode$nullable($elm$json$Json$Decode$int)));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var msg = _v0.a;
		return $author$project$Msg$NotificationsMsg(msg);
	} else {
		return $author$project$Msg$NoOp;
	}
};
var $author$project$Update$Sessions$GotSessions = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Subscriptions$decodeSessionsReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$sessionList)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$SessionsMsg(
			A2($author$project$Update$Sessions$GotSessions, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$SessionsMsg(
			A2(
				$author$project$Update$Sessions$GotSessions,
				'',
				$elm$core$Result$Err(
					'Failed to decode sessions response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$Admin$GotTurnFailure = F3(
	function (a, b, c) {
		return {$: 52, a: a, b: b, c: c};
	});
var $author$project$Api$TurnFailure$TurnFailure = F3(
	function (year, summary, attempts) {
		return {a3: attempts, fz: summary, df: year};
	});
var $author$project$Api$TurnFailure$TurnAttempt = F7(
	function (orders, playerOrder, nickname, blocking, engineMessage, error, screenshot) {
		return {a5: blocking, dM: engineMessage, dN: error, b$: nickname, eO: orders, eS: playerOrder, ff: screenshot};
	});
var $author$project$Api$Decode$turnAttempt = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'screenshot',
	$elm$json$Json$Decode$string,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'error',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'engineMessage',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'blocking',
				$elm$json$Json$Decode$bool,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'nickname',
					$elm$json$Json$Decode$string,
					A4(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
						'playerOrder',
						$elm$json$Json$Decode$maybe($elm$json$Json$Decode$int),
						$elm$core$Maybe$Nothing,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'orders',
							$elm$json$Json$Decode$string,
							$elm$json$Json$Decode$succeed($author$project$Api$TurnFailure$TurnAttempt))))))));
var $author$project$Api$Decode$turnFailure = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'attempts',
	$elm$json$Json$Decode$list($author$project$Api$Decode$turnAttempt),
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'summary',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'year',
			$elm$json$Json$Decode$int,
			$elm$json$Json$Decode$succeed($author$project$Api$TurnFailure$TurnFailure))));
var $author$project$Subscriptions$decodeTurnFailureResult = function (value) {
	var decoder = A4(
		$elm$json$Json$Decode$map3,
		F3(
			function (serverUrl, sessionId, result) {
				return _Utils_Tuple3(serverUrl, sessionId, result);
			}),
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2(
						$elm$json$Json$Decode$field,
						'ok',
						$elm$json$Json$Decode$nullable($author$project$Api$Decode$turnFailure))),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var sessionId = _v1.b;
		var result = _v1.c;
		return $author$project$Msg$AdminMsg(
			A3($author$project$Update$Admin$GotTurnFailure, serverUrl, sessionId, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$AdminMsg(
			A3(
				$author$project$Update$Admin$GotTurnFailure,
				'',
				'',
				$elm$core$Result$Err(
					$elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$TurnFiles$GotTurnFiles = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Subscriptions$decodeTurnReceived = function (value) {
	var decoder = A3(
		$elm$json$Json$Decode$map2,
		$elm$core$Tuple$pair,
		A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
		$elm$json$Json$Decode$oneOf(
			_List_fromArray(
				[
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Ok,
					A2($elm$json$Json$Decode$field, 'ok', $author$project$Api$Decode$turnFiles)),
					A2(
					$elm$json$Json$Decode$map,
					$elm$core$Result$Err,
					A2($elm$json$Json$Decode$field, 'error', $elm$json$Json$Decode$string))
				])));
	var _v0 = A2($elm$json$Json$Decode$decodeValue, decoder, value);
	if (!_v0.$) {
		var _v1 = _v0.a;
		var serverUrl = _v1.a;
		var result = _v1.b;
		return $author$project$Msg$TurnFilesMsg(
			A2($author$project$Update$TurnFiles$GotTurnFiles, serverUrl, result));
	} else {
		var err = _v0.a;
		return $author$project$Msg$TurnFilesMsg(
			A2(
				$author$project$Update$TurnFiles$GotTurnFiles,
				'',
				$elm$core$Result$Err(
					'Failed to decode turn files response: ' + $elm$json$Json$Decode$errorToString(err))));
	}
};
var $author$project$Update$UI$ZoomIn = {$: 2};
var $author$project$Update$UI$ZoomOut = {$: 3};
var $author$project$Update$UI$ZoomReset = {$: 4};
var $author$project$Subscriptions$decodeZoomKey = function (key) {
	switch (key) {
		case 'in':
			return $author$project$Msg$UIMsg($author$project$Update$UI$ZoomIn);
		case 'out':
			return $author$project$Msg$UIMsg($author$project$Update$UI$ZoomOut);
		case 'reset':
			return $author$project$Msg$UIMsg($author$project$Update$UI$ZoomReset);
		default:
			return $author$project$Msg$NoOp;
	}
};
var $author$project$Ports$defaultServerAdded = _Platform_incomingPort('defaultServerAdded', $elm$json$Json$Decode$value);
var $author$project$Ports$deleteUserResult = _Platform_incomingPort('deleteUserResult', $elm$json$Json$Decode$value);
var $author$project$Ports$disconnectResult = _Platform_incomingPort('disconnectResult', $elm$json$Json$Decode$value);
var $author$project$Ports$enableBrowserStarsSet = _Platform_incomingPort('enableBrowserStarsSet', $elm$json$Json$Decode$value);
var $author$project$Ports$escapePressed = _Platform_incomingPort(
	'escapePressed',
	$elm$json$Json$Decode$null(0));
var $elm$time$Time$Every = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$State = F2(
	function (taggers, processes) {
		return {cl: processes, c0: taggers};
	});
var $elm$time$Time$init = $elm$core$Task$succeed(
	A2($elm$time$Time$State, $elm$core$Dict$empty, $elm$core$Dict$empty));
var $elm$core$Basics$compare = _Utils_compare;
var $elm$core$Dict$get = F2(
	function (targetKey, dict) {
		get:
		while (true) {
			if (dict.$ === -2) {
				return $elm$core$Maybe$Nothing;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var _v1 = A2($elm$core$Basics$compare, targetKey, key);
				switch (_v1) {
					case 0:
						var $temp$targetKey = targetKey,
							$temp$dict = left;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
					case 1:
						return $elm$core$Maybe$Just(value);
					default:
						var $temp$targetKey = targetKey,
							$temp$dict = right;
						targetKey = $temp$targetKey;
						dict = $temp$dict;
						continue get;
				}
			}
		}
	});
var $elm$core$Dict$Black = 1;
var $elm$core$Dict$RBNode_elm_builtin = F5(
	function (a, b, c, d, e) {
		return {$: -1, a: a, b: b, c: c, d: d, e: e};
	});
var $elm$core$Dict$Red = 0;
var $elm$core$Dict$balance = F5(
	function (color, key, value, left, right) {
		if ((right.$ === -1) && (!right.a)) {
			var _v1 = right.a;
			var rK = right.b;
			var rV = right.c;
			var rLeft = right.d;
			var rRight = right.e;
			if ((left.$ === -1) && (!left.a)) {
				var _v3 = left.a;
				var lK = left.b;
				var lV = left.c;
				var lLeft = left.d;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					key,
					value,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					rK,
					rV,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, left, rLeft),
					rRight);
			}
		} else {
			if ((((left.$ === -1) && (!left.a)) && (left.d.$ === -1)) && (!left.d.a)) {
				var _v5 = left.a;
				var lK = left.b;
				var lV = left.c;
				var _v6 = left.d;
				var _v7 = _v6.a;
				var llK = _v6.b;
				var llV = _v6.c;
				var llLeft = _v6.d;
				var llRight = _v6.e;
				var lRight = left.e;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					0,
					lK,
					lV,
					A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 1, key, value, lRight, right));
			} else {
				return A5($elm$core$Dict$RBNode_elm_builtin, color, key, value, left, right);
			}
		}
	});
var $elm$core$Dict$insertHelp = F3(
	function (key, value, dict) {
		if (dict.$ === -2) {
			return A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, $elm$core$Dict$RBEmpty_elm_builtin, $elm$core$Dict$RBEmpty_elm_builtin);
		} else {
			var nColor = dict.a;
			var nKey = dict.b;
			var nValue = dict.c;
			var nLeft = dict.d;
			var nRight = dict.e;
			var _v1 = A2($elm$core$Basics$compare, key, nKey);
			switch (_v1) {
				case 0:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						A3($elm$core$Dict$insertHelp, key, value, nLeft),
						nRight);
				case 1:
					return A5($elm$core$Dict$RBNode_elm_builtin, nColor, nKey, value, nLeft, nRight);
				default:
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						nLeft,
						A3($elm$core$Dict$insertHelp, key, value, nRight));
			}
		}
	});
var $elm$core$Dict$insert = F3(
	function (key, value, dict) {
		var _v0 = A3($elm$core$Dict$insertHelp, key, value, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$time$Time$addMySub = F2(
	function (_v0, state) {
		var interval = _v0.a;
		var tagger = _v0.b;
		var _v1 = A2($elm$core$Dict$get, interval, state);
		if (_v1.$ === 1) {
			return A3(
				$elm$core$Dict$insert,
				interval,
				_List_fromArray(
					[tagger]),
				state);
		} else {
			var taggers = _v1.a;
			return A3(
				$elm$core$Dict$insert,
				interval,
				A2($elm$core$List$cons, tagger, taggers),
				state);
		}
	});
var $elm$core$Process$kill = _Scheduler_kill;
var $elm$core$Dict$foldl = F3(
	function (func, acc, dict) {
		foldl:
		while (true) {
			if (dict.$ === -2) {
				return acc;
			} else {
				var key = dict.b;
				var value = dict.c;
				var left = dict.d;
				var right = dict.e;
				var $temp$func = func,
					$temp$acc = A3(
					func,
					key,
					value,
					A3($elm$core$Dict$foldl, func, acc, left)),
					$temp$dict = right;
				func = $temp$func;
				acc = $temp$acc;
				dict = $temp$dict;
				continue foldl;
			}
		}
	});
var $elm$core$Dict$merge = F6(
	function (leftStep, bothStep, rightStep, leftDict, rightDict, initialResult) {
		var stepState = F3(
			function (rKey, rValue, _v0) {
				stepState:
				while (true) {
					var list = _v0.a;
					var result = _v0.b;
					if (!list.b) {
						return _Utils_Tuple2(
							list,
							A3(rightStep, rKey, rValue, result));
					} else {
						var _v2 = list.a;
						var lKey = _v2.a;
						var lValue = _v2.b;
						var rest = list.b;
						if (_Utils_cmp(lKey, rKey) < 0) {
							var $temp$rKey = rKey,
								$temp$rValue = rValue,
								$temp$_v0 = _Utils_Tuple2(
								rest,
								A3(leftStep, lKey, lValue, result));
							rKey = $temp$rKey;
							rValue = $temp$rValue;
							_v0 = $temp$_v0;
							continue stepState;
						} else {
							if (_Utils_cmp(lKey, rKey) > 0) {
								return _Utils_Tuple2(
									list,
									A3(rightStep, rKey, rValue, result));
							} else {
								return _Utils_Tuple2(
									rest,
									A4(bothStep, lKey, lValue, rValue, result));
							}
						}
					}
				}
			});
		var _v3 = A3(
			$elm$core$Dict$foldl,
			stepState,
			_Utils_Tuple2(
				$elm$core$Dict$toList(leftDict),
				initialResult),
			rightDict);
		var leftovers = _v3.a;
		var intermediateResult = _v3.b;
		return A3(
			$elm$core$List$foldl,
			F2(
				function (_v4, result) {
					var k = _v4.a;
					var v = _v4.b;
					return A3(leftStep, k, v, result);
				}),
			intermediateResult,
			leftovers);
	});
var $elm$core$Platform$sendToSelf = _Platform_sendToSelf;
var $elm$time$Time$Name = function (a) {
	return {$: 0, a: a};
};
var $elm$time$Time$Offset = function (a) {
	return {$: 1, a: a};
};
var $elm$time$Time$Zone = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $elm$time$Time$customZone = $elm$time$Time$Zone;
var $elm$time$Time$setInterval = _Time_setInterval;
var $elm$core$Process$spawn = _Scheduler_spawn;
var $elm$time$Time$spawnHelp = F3(
	function (router, intervals, processes) {
		if (!intervals.b) {
			return $elm$core$Task$succeed(processes);
		} else {
			var interval = intervals.a;
			var rest = intervals.b;
			var spawnTimer = $elm$core$Process$spawn(
				A2(
					$elm$time$Time$setInterval,
					interval,
					A2($elm$core$Platform$sendToSelf, router, interval)));
			var spawnRest = function (id) {
				return A3(
					$elm$time$Time$spawnHelp,
					router,
					rest,
					A3($elm$core$Dict$insert, interval, id, processes));
			};
			return A2($elm$core$Task$andThen, spawnRest, spawnTimer);
		}
	});
var $elm$time$Time$onEffects = F3(
	function (router, subs, _v0) {
		var processes = _v0.cl;
		var rightStep = F3(
			function (_v6, id, _v7) {
				var spawns = _v7.a;
				var existing = _v7.b;
				var kills = _v7.c;
				return _Utils_Tuple3(
					spawns,
					existing,
					A2(
						$elm$core$Task$andThen,
						function (_v5) {
							return kills;
						},
						$elm$core$Process$kill(id)));
			});
		var newTaggers = A3($elm$core$List$foldl, $elm$time$Time$addMySub, $elm$core$Dict$empty, subs);
		var leftStep = F3(
			function (interval, taggers, _v4) {
				var spawns = _v4.a;
				var existing = _v4.b;
				var kills = _v4.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, interval, spawns),
					existing,
					kills);
			});
		var bothStep = F4(
			function (interval, taggers, id, _v3) {
				var spawns = _v3.a;
				var existing = _v3.b;
				var kills = _v3.c;
				return _Utils_Tuple3(
					spawns,
					A3($elm$core$Dict$insert, interval, id, existing),
					kills);
			});
		var _v1 = A6(
			$elm$core$Dict$merge,
			leftStep,
			bothStep,
			rightStep,
			newTaggers,
			processes,
			_Utils_Tuple3(
				_List_Nil,
				$elm$core$Dict$empty,
				$elm$core$Task$succeed(0)));
		var spawnList = _v1.a;
		var existingDict = _v1.b;
		var killTask = _v1.c;
		return A2(
			$elm$core$Task$andThen,
			function (newProcesses) {
				return $elm$core$Task$succeed(
					A2($elm$time$Time$State, newTaggers, newProcesses));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v2) {
					return A3($elm$time$Time$spawnHelp, router, spawnList, existingDict);
				},
				killTask));
	});
var $elm$time$Time$Posix = $elm$core$Basics$identity;
var $elm$time$Time$millisToPosix = $elm$core$Basics$identity;
var $elm$time$Time$now = _Time_now($elm$time$Time$millisToPosix);
var $elm$time$Time$onSelfMsg = F3(
	function (router, interval, state) {
		var _v0 = A2($elm$core$Dict$get, interval, state.c0);
		if (_v0.$ === 1) {
			return $elm$core$Task$succeed(state);
		} else {
			var taggers = _v0.a;
			var tellTaggers = function (time) {
				return $elm$core$Task$sequence(
					A2(
						$elm$core$List$map,
						function (tagger) {
							return A2(
								$elm$core$Platform$sendToApp,
								router,
								tagger(time));
						},
						taggers));
			};
			return A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$succeed(state);
				},
				A2($elm$core$Task$andThen, tellTaggers, $elm$time$Time$now));
		}
	});
var $elm$time$Time$subMap = F2(
	function (f, _v0) {
		var interval = _v0.a;
		var tagger = _v0.b;
		return A2(
			$elm$time$Time$Every,
			interval,
			A2($elm$core$Basics$composeL, f, tagger));
	});
_Platform_effectManagers['Time'] = _Platform_createManager($elm$time$Time$init, $elm$time$Time$onEffects, $elm$time$Time$onSelfMsg, 0, $elm$time$Time$subMap);
var $elm$time$Time$subscription = _Platform_leaf('Time');
var $elm$time$Time$every = F2(
	function (interval, tagger) {
		return $elm$time$Time$subscription(
			A2($elm$time$Time$Every, interval, tagger));
	});
var $author$project$Ports$fileAccessesReceived = _Platform_incomingPort('fileAccessesReceived', $elm$json$Json$Decode$value);
var $elm$json$Json$Decode$float = _Json_decodeFloat;
var $author$project$Ports$gameStarted = _Platform_incomingPort('gameStarted', $elm$json$Json$Decode$value);
var $author$project$Ports$gifSaved = _Platform_incomingPort('gifSaved', $elm$json$Json$Decode$value);
var $author$project$Ports$hasDefaultServerResult = _Platform_incomingPort('hasDefaultServerResult', $elm$json$Json$Decode$value);
var $author$project$Ports$hasStarsExeResult = _Platform_incomingPort('hasStarsExeResult', $elm$json$Json$Decode$value);
var $author$project$Ports$historicBackupDownloaded = _Platform_incomingPort('historicBackupDownloaded', $elm$json$Json$Decode$value);
var $author$project$Ports$invitationAccepted = _Platform_incomingPort('invitationAccepted', $elm$json$Json$Decode$value);
var $author$project$Ports$invitationDeclined = _Platform_incomingPort('invitationDeclined', $elm$json$Json$Decode$value);
var $author$project$Ports$invitationsReceived = _Platform_incomingPort('invitationsReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$inviteResult = _Platform_incomingPort('inviteResult', $elm$json$Json$Decode$value);
var $author$project$Ports$latestTurnReceived = _Platform_incomingPort('latestTurnReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$launchStarsResult = _Platform_incomingPort('launchStarsResult', $elm$json$Json$Decode$value);
var $author$project$Ports$mapGenerated = _Platform_incomingPort('mapGenerated', $elm$json$Json$Decode$value);
var $author$project$Ports$mapSaved = _Platform_incomingPort('mapSaved', $elm$json$Json$Decode$value);
var $author$project$Ports$memberPromoted = _Platform_incomingPort('memberPromoted', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationFileAccess = _Platform_incomingPort('notificationFileAccess', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationInvitation = _Platform_incomingPort('notificationInvitation', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationOrderStatus = _Platform_incomingPort('notificationOrderStatus', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationPendingRegistration = _Platform_incomingPort('notificationPendingRegistration', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationPlayerRace = _Platform_incomingPort('notificationPlayerRace', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationRace = _Platform_incomingPort('notificationRace', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationRuleset = _Platform_incomingPort('notificationRuleset', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationSession = _Platform_incomingPort('notificationSession', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationSessionTurn = _Platform_incomingPort('notificationSessionTurn', $elm$json$Json$Decode$value);
var $author$project$Ports$notificationTurnFailure = _Platform_incomingPort('notificationTurnFailure', $elm$json$Json$Decode$value);
var $author$project$Api$Decode$ntvdmCheckResult = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'helpUrl',
	$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string),
	$elm$core$Maybe$Nothing,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'message',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'is64Bit',
			$elm$json$Json$Decode$bool,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'available',
				$elm$json$Json$Decode$bool,
				$elm$json$Json$Decode$succeed(
					F4(
						function (a, i, m, h) {
							return {dl: a, d5: h, ef: i, bU: m};
						}))))));
var $author$project$Ports$ntvdmChecked = _Platform_incomingPort('ntvdmChecked', $elm$json$Json$Decode$value);
var $elm$browser$Browser$Events$Document = 0;
var $elm$browser$Browser$Events$MySub = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $elm$browser$Browser$Events$State = F2(
	function (subs, pids) {
		return {cg: pids, c_: subs};
	});
var $elm$browser$Browser$Events$init = $elm$core$Task$succeed(
	A2($elm$browser$Browser$Events$State, _List_Nil, $elm$core$Dict$empty));
var $elm$browser$Browser$Events$nodeToKey = function (node) {
	if (!node) {
		return 'd_';
	} else {
		return 'w_';
	}
};
var $elm$browser$Browser$Events$addKey = function (sub) {
	var node = sub.a;
	var name = sub.b;
	return _Utils_Tuple2(
		_Utils_ap(
			$elm$browser$Browser$Events$nodeToKey(node),
			name),
		sub);
};
var $elm$core$Dict$fromList = function (assocs) {
	return A3(
		$elm$core$List$foldl,
		F2(
			function (_v0, dict) {
				var key = _v0.a;
				var value = _v0.b;
				return A3($elm$core$Dict$insert, key, value, dict);
			}),
		$elm$core$Dict$empty,
		assocs);
};
var $elm$browser$Browser$Events$Event = F2(
	function (key, event) {
		return {bp: event, bO: key};
	});
var $elm$browser$Browser$Events$spawn = F3(
	function (router, key, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var actualNode = function () {
			if (!node) {
				return _Browser_doc;
			} else {
				return _Browser_window;
			}
		}();
		return A2(
			$elm$core$Task$map,
			function (value) {
				return _Utils_Tuple2(key, value);
			},
			A3(
				_Browser_on,
				actualNode,
				name,
				function (event) {
					return A2(
						$elm$core$Platform$sendToSelf,
						router,
						A2($elm$browser$Browser$Events$Event, key, event));
				}));
	});
var $elm$core$Dict$union = F2(
	function (t1, t2) {
		return A3($elm$core$Dict$foldl, $elm$core$Dict$insert, t2, t1);
	});
var $elm$browser$Browser$Events$onEffects = F3(
	function (router, subs, state) {
		var stepRight = F3(
			function (key, sub, _v6) {
				var deads = _v6.a;
				var lives = _v6.b;
				var news = _v6.c;
				return _Utils_Tuple3(
					deads,
					lives,
					A2(
						$elm$core$List$cons,
						A3($elm$browser$Browser$Events$spawn, router, key, sub),
						news));
			});
		var stepLeft = F3(
			function (_v4, pid, _v5) {
				var deads = _v5.a;
				var lives = _v5.b;
				var news = _v5.c;
				return _Utils_Tuple3(
					A2($elm$core$List$cons, pid, deads),
					lives,
					news);
			});
		var stepBoth = F4(
			function (key, pid, _v2, _v3) {
				var deads = _v3.a;
				var lives = _v3.b;
				var news = _v3.c;
				return _Utils_Tuple3(
					deads,
					A3($elm$core$Dict$insert, key, pid, lives),
					news);
			});
		var newSubs = A2($elm$core$List$map, $elm$browser$Browser$Events$addKey, subs);
		var _v0 = A6(
			$elm$core$Dict$merge,
			stepLeft,
			stepBoth,
			stepRight,
			state.cg,
			$elm$core$Dict$fromList(newSubs),
			_Utils_Tuple3(_List_Nil, $elm$core$Dict$empty, _List_Nil));
		var deadPids = _v0.a;
		var livePids = _v0.b;
		var makeNewPids = _v0.c;
		return A2(
			$elm$core$Task$andThen,
			function (pids) {
				return $elm$core$Task$succeed(
					A2(
						$elm$browser$Browser$Events$State,
						newSubs,
						A2(
							$elm$core$Dict$union,
							livePids,
							$elm$core$Dict$fromList(pids))));
			},
			A2(
				$elm$core$Task$andThen,
				function (_v1) {
					return $elm$core$Task$sequence(makeNewPids);
				},
				$elm$core$Task$sequence(
					A2($elm$core$List$map, $elm$core$Process$kill, deadPids))));
	});
var $elm$core$List$maybeCons = F3(
	function (f, mx, xs) {
		var _v0 = f(mx);
		if (!_v0.$) {
			var x = _v0.a;
			return A2($elm$core$List$cons, x, xs);
		} else {
			return xs;
		}
	});
var $elm$core$List$filterMap = F2(
	function (f, xs) {
		return A3(
			$elm$core$List$foldr,
			$elm$core$List$maybeCons(f),
			_List_Nil,
			xs);
	});
var $elm$browser$Browser$Events$onSelfMsg = F3(
	function (router, _v0, state) {
		var key = _v0.bO;
		var event = _v0.bp;
		var toMessage = function (_v2) {
			var subKey = _v2.a;
			var _v3 = _v2.b;
			var node = _v3.a;
			var name = _v3.b;
			var decoder = _v3.c;
			return _Utils_eq(subKey, key) ? A2(_Browser_decodeEvent, decoder, event) : $elm$core$Maybe$Nothing;
		};
		var messages = A2($elm$core$List$filterMap, toMessage, state.c_);
		return A2(
			$elm$core$Task$andThen,
			function (_v1) {
				return $elm$core$Task$succeed(state);
			},
			$elm$core$Task$sequence(
				A2(
					$elm$core$List$map,
					$elm$core$Platform$sendToApp(router),
					messages)));
	});
var $elm$browser$Browser$Events$subMap = F2(
	function (func, _v0) {
		var node = _v0.a;
		var name = _v0.b;
		var decoder = _v0.c;
		return A3(
			$elm$browser$Browser$Events$MySub,
			node,
			name,
			A2($elm$json$Json$Decode$map, func, decoder));
	});
_Platform_effectManagers['Browser.Events'] = _Platform_createManager($elm$browser$Browser$Events$init, $elm$browser$Browser$Events$onEffects, $elm$browser$Browser$Events$onSelfMsg, 0, $elm$browser$Browser$Events$subMap);
var $elm$browser$Browser$Events$subscription = _Platform_leaf('Browser.Events');
var $elm$browser$Browser$Events$on = F3(
	function (node, name, decoder) {
		return $elm$browser$Browser$Events$subscription(
			A3($elm$browser$Browser$Events$MySub, node, name, decoder));
	});
var $elm$browser$Browser$Events$onMouseMove = A2($elm$browser$Browser$Events$on, 0, 'mousemove');
var $elm$browser$Browser$Events$onMouseUp = A2($elm$browser$Browser$Events$on, 0, 'mouseup');
var $author$project$Ports$orderConflictReceived = _Platform_incomingPort('orderConflictReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$ordersStatusReceived = _Platform_incomingPort('ordersStatusReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$pendingRegistrationsReceived = _Platform_incomingPort('pendingRegistrationsReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$playerControlReceived = _Platform_incomingPort('playerControlReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$playerReadyResult = _Platform_incomingPort('playerReadyResult', $elm$json$Json$Decode$value);
var $author$project$Ports$playersReordered = _Platform_incomingPort('playersReordered', $elm$json$Json$Decode$value);
var $author$project$Ports$raceBuilderSaved = _Platform_incomingPort('raceBuilderSaved', $elm$json$Json$Decode$value);
var $author$project$Ports$raceBuilderValidation = _Platform_incomingPort('raceBuilderValidation', $elm$json$Json$Decode$value);
var $author$project$Model$RaceConfig = function (singularName) {
	return function (pluralName) {
		return function (password) {
			return function (icon) {
				return function (prt) {
					return function (lrt) {
						return function (gravityCenter) {
							return function (gravityWidth) {
								return function (gravityImmune) {
									return function (temperatureCenter) {
										return function (temperatureWidth) {
											return function (temperatureImmune) {
												return function (radiationCenter) {
													return function (radiationWidth) {
														return function (radiationImmune) {
															return function (growthRate) {
																return function (colonistsPerResource) {
																	return function (factoryOutput) {
																		return function (factoryCost) {
																			return function (factoryCount) {
																				return function (factoriesUseLessGerm) {
																					return function (mineOutput) {
																						return function (mineCost) {
																							return function (mineCount) {
																								return function (researchEnergy) {
																									return function (researchWeapons) {
																										return function (researchPropulsion) {
																											return function (researchConstruction) {
																												return function (researchElectronics) {
																													return function (researchBiotech) {
																														return function (techsStartHigh) {
																															return function (leftoverPointsOn) {
																																return {du: colonistsPerResource, dS: factoriesUseLessGerm, dT: factoryCost, dU: factoryCount, dV: factoryOutput, d_: gravityCenter, d$: gravityImmune, d0: gravityWidth, d1: growthRate, d7: icon, en: leftoverPointsOn, eo: lrt, et: mineCost, eu: mineCount, ev: mineOutput, eP: password, eV: pluralName, eW: prt, eZ: radiationCenter, e_: radiationImmune, e$: radiationWidth, e4: researchBiotech, e5: researchConstruction, e6: researchElectronics, e7: researchEnergy, e8: researchPropulsion, e9: researchWeapons, fu: singularName, fC: techsStartHigh, fD: temperatureCenter, fE: temperatureImmune, fF: temperatureWidth};
																															};
																														};
																													};
																												};
																											};
																										};
																									};
																								};
																							};
																						};
																					};
																				};
																			};
																		};
																	};
																};
															};
														};
													};
												};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Api$LeftoverPointsOption$Defenses = 4;
var $author$project$Api$LeftoverPointsOption$Factories = 3;
var $author$project$Api$LeftoverPointsOption$MineralConcentrations = 1;
var $author$project$Api$LeftoverPointsOption$Mines = 2;
var $author$project$Api$LeftoverPointsOption$SurfaceMinerals = 0;
var $author$project$Api$LeftoverPointsOption$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		case 4:
			return $elm$core$Maybe$Just(4);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$leftoverPointsOptionDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$LeftoverPointsOption$fromInt(n);
		if (!_v0.$) {
			var opt = _v0.a;
			return $elm$json$Json$Decode$succeed(opt);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid leftover points option: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$LRT$AdvancedRemoteMining = 2;
var $author$project$Api$LRT$BleedingEdgeTechnology = 12;
var $author$project$Api$LRT$CheapEngines = 8;
var $author$project$Api$LRT$GeneralizedResearch = 4;
var $author$project$Api$LRT$ImprovedFuelEfficiency = 0;
var $author$project$Api$LRT$ImprovedStarbases = 3;
var $author$project$Api$LRT$LowStartingPopulation = 11;
var $author$project$Api$LRT$MineralAlchemy = 6;
var $author$project$Api$LRT$NoAdvancedScanners = 10;
var $author$project$Api$LRT$NoRamScoopEngines = 7;
var $author$project$Api$LRT$OnlyBasicRemoteMining = 9;
var $author$project$Api$LRT$RegeneratingShields = 13;
var $author$project$Api$LRT$TotalTerraforming = 1;
var $author$project$Api$LRT$UltimateRecycling = 5;
var $author$project$Api$LRT$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		case 4:
			return $elm$core$Maybe$Just(4);
		case 5:
			return $elm$core$Maybe$Just(5);
		case 6:
			return $elm$core$Maybe$Just(6);
		case 7:
			return $elm$core$Maybe$Just(7);
		case 8:
			return $elm$core$Maybe$Just(8);
		case 9:
			return $elm$core$Maybe$Just(9);
		case 10:
			return $elm$core$Maybe$Just(10);
		case 11:
			return $elm$core$Maybe$Just(11);
		case 12:
			return $elm$core$Maybe$Just(12);
		case 13:
			return $elm$core$Maybe$Just(13);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$lrtDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$LRT$fromInt(n);
		if (!_v0.$) {
			var lrt = _v0.a;
			return $elm$json$Json$Decode$succeed(lrt);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid LRT index: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$PRT$AlternateReality = 8;
var $author$project$Api$PRT$ClaimAdjuster = 3;
var $author$project$Api$PRT$HyperExpansion = 0;
var $author$project$Api$PRT$InnerStrength = 4;
var $author$project$Api$PRT$InterstellarTraveler = 7;
var $author$project$Api$PRT$JackOfAllTrades = 9;
var $author$project$Api$PRT$PacketPhysics = 6;
var $author$project$Api$PRT$SpaceDemolition = 5;
var $author$project$Api$PRT$SuperStealth = 1;
var $author$project$Api$PRT$WarMonger = 2;
var $author$project$Api$PRT$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		case 4:
			return $elm$core$Maybe$Just(4);
		case 5:
			return $elm$core$Maybe$Just(5);
		case 6:
			return $elm$core$Maybe$Just(6);
		case 7:
			return $elm$core$Maybe$Just(7);
		case 8:
			return $elm$core$Maybe$Just(8);
		case 9:
			return $elm$core$Maybe$Just(9);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$prtDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$PRT$fromInt(n);
		if (!_v0.$) {
			var prt = _v0.a;
			return $elm$json$Json$Decode$succeed(prt);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid PRT index: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$ResearchLevel$Cheap = 2;
var $author$project$Api$ResearchLevel$Expensive = 0;
var $author$project$Api$ResearchLevel$Standard = 1;
var $author$project$Api$ResearchLevel$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Decode$researchLevelDecoder = A2(
	$elm$json$Json$Decode$andThen,
	function (n) {
		var _v0 = $author$project$Api$ResearchLevel$fromInt(n);
		if (!_v0.$) {
			var level = _v0.a;
			return $elm$json$Json$Decode$succeed(level);
		} else {
			return $elm$json$Json$Decode$fail(
				'Invalid research level: ' + $elm$core$String$fromInt(n));
		}
	},
	$elm$json$Json$Decode$int);
var $author$project$Api$Decode$raceConfig = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'leftoverPointsOn',
	$author$project$Api$Decode$leftoverPointsOptionDecoder,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'techsStartHigh',
		$elm$json$Json$Decode$bool,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'researchBiotech',
			$author$project$Api$Decode$researchLevelDecoder,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'researchElectronics',
				$author$project$Api$Decode$researchLevelDecoder,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'researchConstruction',
					$author$project$Api$Decode$researchLevelDecoder,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'researchPropulsion',
						$author$project$Api$Decode$researchLevelDecoder,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'researchWeapons',
							$author$project$Api$Decode$researchLevelDecoder,
							A3(
								$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
								'researchEnergy',
								$author$project$Api$Decode$researchLevelDecoder,
								A3(
									$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
									'mineCount',
									$elm$json$Json$Decode$int,
									A3(
										$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
										'mineCost',
										$elm$json$Json$Decode$int,
										A3(
											$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
											'mineOutput',
											$elm$json$Json$Decode$int,
											A3(
												$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
												'factoriesUseLessGerm',
												$elm$json$Json$Decode$bool,
												A3(
													$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
													'factoryCount',
													$elm$json$Json$Decode$int,
													A3(
														$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
														'factoryCost',
														$elm$json$Json$Decode$int,
														A3(
															$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
															'factoryOutput',
															$elm$json$Json$Decode$int,
															A3(
																$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																'colonistsPerResource',
																$elm$json$Json$Decode$int,
																A3(
																	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																	'growthRate',
																	$elm$json$Json$Decode$int,
																	A3(
																		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																		'radiationImmune',
																		$elm$json$Json$Decode$bool,
																		A3(
																			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																			'radiationWidth',
																			$elm$json$Json$Decode$int,
																			A3(
																				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																				'radiationCenter',
																				$elm$json$Json$Decode$int,
																				A3(
																					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																					'temperatureImmune',
																					$elm$json$Json$Decode$bool,
																					A3(
																						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																						'temperatureWidth',
																						$elm$json$Json$Decode$int,
																						A3(
																							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																							'temperatureCenter',
																							$elm$json$Json$Decode$int,
																							A3(
																								$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																								'gravityImmune',
																								$elm$json$Json$Decode$bool,
																								A3(
																									$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																									'gravityWidth',
																									$elm$json$Json$Decode$int,
																									A3(
																										$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																										'gravityCenter',
																										$elm$json$Json$Decode$int,
																										A4(
																											$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																											'lrt',
																											$elm$json$Json$Decode$list($author$project$Api$Decode$lrtDecoder),
																											_List_Nil,
																											A3(
																												$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																												'prt',
																												$author$project$Api$Decode$prtDecoder,
																												A3(
																													$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																													'icon',
																													$elm$json$Json$Decode$int,
																													A4(
																														$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
																														'password',
																														$elm$json$Json$Decode$string,
																														'',
																														A3(
																															$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																															'pluralName',
																															$elm$json$Json$Decode$string,
																															A3(
																																$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
																																'singularName',
																																$elm$json$Json$Decode$string,
																																$elm$json$Json$Decode$succeed($author$project$Model$RaceConfig)))))))))))))))))))))))))))))))));
var $author$project$Ports$raceDeleted = _Platform_incomingPort('raceDeleted', $elm$json$Json$Decode$value);
var $author$project$Ports$raceDownloaded = _Platform_incomingPort('raceDownloaded', $elm$json$Json$Decode$value);
var $author$project$Ports$raceFileConfigLoaded = _Platform_incomingPort('raceFileConfigLoaded', $elm$json$Json$Decode$value);
var $author$project$Api$Decode$raceList = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			$elm$json$Json$Decode$list($author$project$Api$Decode$race),
			$elm$json$Json$Decode$null(_List_Nil)
		]));
var $author$project$Ports$raceTemplateReceived = _Platform_incomingPort('raceTemplateReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$raceUploaded = _Platform_incomingPort('raceUploaded', $elm$json$Json$Decode$value);
var $author$project$Model$RaceValidation = F7(
	function (points, isValid, errors, warnings, habitability, prtInfos, lrtInfos) {
		return {bo: errors, bF: habitability, bN: isValid, bT: lrtInfos, ci: points, cn: prtInfos, db: warnings};
	});
var $author$project$Model$HabitabilityDisplay = function (gravityMin) {
	return function (gravityMax) {
		return function (gravityRange) {
			return function (gravityImmune) {
				return function (temperatureMin) {
					return function (temperatureMax) {
						return function (temperatureRange) {
							return function (temperatureImmune) {
								return function (radiationMin) {
									return function (radiationMax) {
										return function (radiationRange) {
											return function (radiationImmune) {
												return {d$: gravityImmune, bC: gravityMax, bD: gravityMin, bE: gravityRange, e_: radiationImmune, cq: radiationMax, cr: radiationMin, cs: radiationRange, fE: temperatureImmune, c1: temperatureMax, c2: temperatureMin, c3: temperatureRange};
											};
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Api$Decode$habitabilityDisplay = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'radiationImmune',
	$elm$json$Json$Decode$bool,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'radiationRange',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'radiationMax',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'radiationMin',
				$elm$json$Json$Decode$string,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'temperatureImmune',
					$elm$json$Json$Decode$bool,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'temperatureRange',
						$elm$json$Json$Decode$string,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'temperatureMax',
							$elm$json$Json$Decode$string,
							A3(
								$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
								'temperatureMin',
								$elm$json$Json$Decode$string,
								A3(
									$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
									'gravityImmune',
									$elm$json$Json$Decode$bool,
									A3(
										$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
										'gravityRange',
										$elm$json$Json$Decode$string,
										A3(
											$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
											'gravityMax',
											$elm$json$Json$Decode$string,
											A3(
												$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
												'gravityMin',
												$elm$json$Json$Decode$string,
												$elm$json$Json$Decode$succeed($author$project$Model$HabitabilityDisplay)))))))))))));
var $author$project$Model$LRTInfo = F5(
	function (index, code, name, desc, pointCost) {
		return {a8: code, bj: desc, bJ: index, ey: name, ch: pointCost};
	});
var $author$project$Api$Decode$lrtInfo = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'pointCost',
	$elm$json$Json$Decode$int,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'desc',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'name',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'code',
				$elm$json$Json$Decode$string,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'index',
					$elm$json$Json$Decode$int,
					$elm$json$Json$Decode$succeed($author$project$Model$LRTInfo))))));
var $author$project$Model$PRTInfo = F5(
	function (index, code, name, desc, pointCost) {
		return {a8: code, bj: desc, bJ: index, ey: name, ch: pointCost};
	});
var $author$project$Api$Decode$prtInfo = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'pointCost',
	$elm$json$Json$Decode$int,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'desc',
		$elm$json$Json$Decode$string,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'name',
			$elm$json$Json$Decode$string,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'code',
				$elm$json$Json$Decode$string,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'index',
					$elm$json$Json$Decode$int,
					$elm$json$Json$Decode$succeed($author$project$Model$PRTInfo))))));
var $author$project$Model$RaceValidationError = F2(
	function (field, message) {
		return {dX: field, bU: message};
	});
var $author$project$Api$Decode$raceValidationError = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'message',
	$elm$json$Json$Decode$string,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'field',
		$elm$json$Json$Decode$string,
		$elm$json$Json$Decode$succeed($author$project$Model$RaceValidationError)));
var $author$project$Api$Decode$raceValidation = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'lrtInfos',
	$elm$json$Json$Decode$list($author$project$Api$Decode$lrtInfo),
	_List_Nil,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'prtInfos',
		$elm$json$Json$Decode$list($author$project$Api$Decode$prtInfo),
		_List_Nil,
		A3(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
			'habitability',
			$author$project$Api$Decode$habitabilityDisplay,
			A4(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
				'warnings',
				$elm$json$Json$Decode$list($elm$json$Json$Decode$string),
				_List_Nil,
				A4(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
					'errors',
					$elm$json$Json$Decode$list($author$project$Api$Decode$raceValidationError),
					_List_Nil,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'isValid',
						$elm$json$Json$Decode$bool,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'points',
							$elm$json$Json$Decode$int,
							$elm$json$Json$Decode$succeed($author$project$Model$RaceValidation))))))));
var $author$project$Ports$racesReceived = _Platform_incomingPort('racesReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$registerResult = _Platform_incomingPort('registerResult', $elm$json$Json$Decode$value);
var $author$project$Ports$rejectRegistrationResult = _Platform_incomingPort('rejectRegistrationResult', $elm$json$Json$Decode$value);
var $author$project$Ports$resetApikeyResult = _Platform_incomingPort('resetApikeyResult', $elm$json$Json$Decode$value);
var $author$project$Ports$rulesReceived = _Platform_incomingPort('rulesReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$rulesSet = _Platform_incomingPort('rulesSet', $elm$json$Json$Decode$value);
var $author$project$Ports$sentInvitationCanceled = _Platform_incomingPort('sentInvitationCanceled', $elm$json$Json$Decode$value);
var $author$project$Ports$sentInvitationsReceived = _Platform_incomingPort('sentInvitationsReceived', $elm$json$Json$Decode$value);
var $author$project$Api$Server$Server = F7(
	function (url, name, iconUrl, hasCredentials, defaultUsername, isConnected, order) {
		return {dy: defaultUsername, d2: hasCredentials, d8: iconUrl, eh: isConnected, ey: name, eN: order, fM: url};
	});
var $author$project$Api$Decode$server = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'order',
	$elm$json$Json$Decode$int,
	0,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'isConnected',
		$elm$json$Json$Decode$bool,
		A4(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
			'defaultUsername',
			$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string),
			$elm$core$Maybe$Nothing,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'hasCredentials',
				$elm$json$Json$Decode$bool,
				A4(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
					'iconUrl',
					$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string),
					$elm$core$Maybe$Nothing,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'name',
						$elm$json$Json$Decode$string,
						A3(
							$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
							'url',
							$elm$json$Json$Decode$string,
							$elm$json$Json$Decode$succeed($author$project$Api$Server$Server))))))));
var $author$project$Ports$serverAdded = _Platform_incomingPort('serverAdded', $elm$json$Json$Decode$value);
var $author$project$Api$Decode$serverList = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			$elm$json$Json$Decode$list($author$project$Api$Decode$server),
			$elm$json$Json$Decode$null(_List_Nil)
		]));
var $author$project$Ports$serverRemoved = _Platform_incomingPort('serverRemoved', $elm$json$Json$Decode$value);
var $author$project$Ports$serverUpdated = _Platform_incomingPort('serverUpdated', $elm$json$Json$Decode$value);
var $author$project$Ports$serversDirSelected = _Platform_incomingPort('serversDirSelected', $elm$json$Json$Decode$value);
var $author$project$Ports$serversReceived = _Platform_incomingPort('serversReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$serversReordered = _Platform_incomingPort('serversReordered', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionArchived = _Platform_incomingPort('sessionArchived', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionBackupDownloaded = _Platform_incomingPort('sessionBackupDownloaded', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionCreated = _Platform_incomingPort('sessionCreated', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionDeleted = _Platform_incomingPort('sessionDeleted', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionJoined = _Platform_incomingPort('sessionJoined', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionPlayerRaceReceived = _Platform_incomingPort('sessionPlayerRaceReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionQuit = _Platform_incomingPort('sessionQuit', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionRaceSet = _Platform_incomingPort('sessionRaceSet', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionReceived = _Platform_incomingPort('sessionReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionsReceived = _Platform_incomingPort('sessionsReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$sessionsUpdated = _Platform_incomingPort('sessionsUpdated', $elm$json$Json$Decode$string);
var $author$project$Ports$switchToAIResult = _Platform_incomingPort('switchToAIResult', $elm$json$Json$Decode$value);
var $author$project$Ports$switchToHumanResult = _Platform_incomingPort('switchToHumanResult', $elm$json$Json$Decode$value);
var $author$project$Ports$turnFailureReceived = _Platform_incomingPort('turnFailureReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$turnReceived = _Platform_incomingPort('turnReceived', $elm$json$Json$Decode$value);
var $author$project$Ports$turnUnblocked = _Platform_incomingPort('turnUnblocked', $elm$json$Json$Decode$value);
var $author$project$Ports$uploadAndSetSessionRaceResult = _Platform_incomingPort('uploadAndSetSessionRaceResult', $elm$json$Json$Decode$value);
var $author$project$Ports$useWineSet = _Platform_incomingPort('useWineSet', $elm$json$Json$Decode$value);
var $author$project$Api$UserProfile$Active = 1;
var $author$project$Api$UserProfile$UserProfile = F6(
	function (id, nickname, email, state, isManager, message) {
		return {dK: email, d9: id, ei: isManager, bU: message, b$: nickname, aT: state};
	});
var $author$project$Api$UserProfile$Inactive = 2;
var $author$project$Api$UserProfile$Pending = 0;
var $author$project$Api$Decode$userProfileState = A2(
	$elm$json$Json$Decode$andThen,
	function (str) {
		switch (str) {
			case 'active':
				return $elm$json$Json$Decode$succeed(1);
			case 'pending':
				return $elm$json$Json$Decode$succeed(0);
			case 'inactive':
				return $elm$json$Json$Decode$succeed(2);
			default:
				return $elm$json$Json$Decode$succeed(1);
		}
	},
	$elm$json$Json$Decode$string);
var $author$project$Api$Decode$userProfile = A4(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
	'registrationMessage',
	$elm$json$Json$Decode$maybe($elm$json$Json$Decode$string),
	$elm$core$Maybe$Nothing,
	A4(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
		'isManager',
		$elm$json$Json$Decode$bool,
		false,
		A4(
			$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$optional,
			'state',
			$author$project$Api$Decode$userProfileState,
			1,
			A3(
				$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
				'email',
				$elm$json$Json$Decode$string,
				A3(
					$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
					'nickname',
					$elm$json$Json$Decode$string,
					A3(
						$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
						'id',
						$elm$json$Json$Decode$string,
						$elm$json$Json$Decode$succeed($author$project$Api$UserProfile$UserProfile)))))));
var $author$project$Api$Decode$userProfileList = $elm$json$Json$Decode$oneOf(
	_List_fromArray(
		[
			$elm$json$Json$Decode$list($author$project$Api$Decode$userProfile),
			$elm$json$Json$Decode$null(_List_Nil)
		]));
var $author$project$Ports$userProfilesReceived = _Platform_incomingPort('userProfilesReceived', $elm$json$Json$Decode$value);
var $author$project$Api$Decode$wineCheckResult = A3(
	$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
	'message',
	$elm$json$Json$Decode$string,
	A3(
		$NoRedInk$elm_json_decode_pipeline$Json$Decode$Pipeline$required,
		'valid',
		$elm$json$Json$Decode$bool,
		$elm$json$Json$Decode$succeed(
			F2(
				function (v, m) {
					return {bU: m, fQ: v};
				}))));
var $author$project$Ports$wineInstallChecked = _Platform_incomingPort('wineInstallChecked', $elm$json$Json$Decode$value);
var $author$project$Ports$winePrefixesDirSelected = _Platform_incomingPort('winePrefixesDirSelected', $elm$json$Json$Decode$value);
var $author$project$Ports$zoomKeyPressed = _Platform_incomingPort('zoomKeyPressed', $elm$json$Json$Decode$string);
var $author$project$Ports$zoomLevelSet = _Platform_incomingPort('zoomLevelSet', $elm$json$Json$Decode$value);
var $author$project$Subscriptions$subscriptions = function (model) {
	var serverDragSubs = function () {
		var _v6 = model.cI;
		if (!_v6.$) {
			return _List_fromArray(
				[
					$elm$browser$Browser$Events$onMouseMove(
					A2(
						$elm$json$Json$Decode$map,
						function (y) {
							return $author$project$Msg$DragDropMsg(
								$author$project$Update$DragDrop$ServerDragMove(y));
						},
						A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float))),
					$elm$browser$Browser$Events$onMouseUp(
					$elm$json$Json$Decode$succeed(
						$author$project$Msg$DragDropMsg($author$project$Update$DragDrop$ServerDragEnd)))
				]);
		} else {
			return _List_Nil;
		}
	}();
	var playerDragSubs = function () {
		var _v4 = model.cK;
		if (!_v4.$) {
			var detail = _v4.a;
			var _v5 = detail.dE;
			if (!_v5.$) {
				return _List_fromArray(
					[
						$elm$browser$Browser$Events$onMouseMove(
						A3(
							$elm$json$Json$Decode$map2,
							F2(
								function (x, y) {
									return $author$project$Msg$DragDropMsg(
										A2($author$project$Update$DragDrop$MouseMoveWhileDragging, x, y));
								}),
							A2($elm$json$Json$Decode$field, 'clientX', $elm$json$Json$Decode$float),
							A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float))),
						$elm$browser$Browser$Events$onMouseUp(
						$elm$json$Json$Decode$succeed(
							$author$project$Msg$DragDropMsg($author$project$Update$DragDrop$MouseUpEndDrag)))
					]);
			} else {
				return _List_Nil;
			}
		} else {
			return _List_Nil;
		}
	}();
	var habButtonSubs = function () {
		var _v1 = model.bk;
		if ((!_v1.$) && (_v1.a.$ === 10)) {
			var form = _v1.a.a;
			var _v2 = form.bH;
			if (!_v2.$) {
				return _List_fromArray(
					[
						A2(
						$elm$time$Time$every,
						100,
						function (_v3) {
							return $author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonTick);
						})
					]);
			} else {
				return _List_Nil;
			}
		} else {
			return _List_Nil;
		}
	}();
	return $elm$core$Platform$Sub$batch(
		_Utils_ap(
			playerDragSubs,
			_Utils_ap(
				serverDragSubs,
				_Utils_ap(
					habButtonSubs,
					_List_fromArray(
						[
							$author$project$Ports$serversReceived(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$serverList,
								A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$GotServers))),
							$author$project$Ports$serverAdded(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$server,
								A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$ServerAdded))),
							$author$project$Ports$serverUpdated(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$ServerUpdated))),
							$author$project$Ports$serverRemoved(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$ServerRemoved))),
							$author$project$Ports$hasDefaultServerResult(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$bool,
								A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$GotHasDefaultServer))),
							$author$project$Ports$defaultServerAdded(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$server,
								A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$DefaultServerAdded))),
							$author$project$Ports$connectResult($author$project$Subscriptions$decodeConnectResult),
							$author$project$Ports$disconnectResult($author$project$Subscriptions$decodeDisconnectResult),
							$author$project$Ports$registerResult($author$project$Subscriptions$decodeRegisterResult),
							$author$project$Ports$createUserResult($author$project$Subscriptions$decodeCreateUserResult),
							$author$project$Ports$deleteUserResult($author$project$Subscriptions$decodeDeleteUserResult),
							$author$project$Ports$pendingRegistrationsReceived($author$project$Subscriptions$decodePendingRegistrationsReceived),
							$author$project$Ports$approveRegistrationResult($author$project$Subscriptions$decodeApproveRegistrationResult),
							$author$project$Ports$rejectRegistrationResult($author$project$Subscriptions$decodeRejectRegistrationResult),
							$author$project$Ports$sessionsReceived($author$project$Subscriptions$decodeSessionsReceived),
							$author$project$Ports$archivedSessionsReceived($author$project$Subscriptions$decodeArchivedSessionsReceived),
							$author$project$Ports$sessionReceived($author$project$Subscriptions$decodeSessionReceived),
							$author$project$Ports$sessionCreated(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$session,
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$SessionCreated, url, result));
									}))),
							$author$project$Ports$sessionJoined(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$session,
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$SessionJoined, url, result));
									}))),
							$author$project$Ports$sessionDeleted(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$SessionDeleted, url, result));
									}))),
							$author$project$Ports$sessionQuit(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$SessionQuitResult, url, result));
									}))),
							$author$project$Ports$memberPromoted(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$MemberPromoted, url, result));
									}))),
							$author$project$Ports$sessionArchived(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$SessionArchived, url, result));
									}))),
							$author$project$Ports$userProfilesReceived(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$userProfileList,
								F2(
									function (url, result) {
										return $author$project$Msg$SessionDetailMsg(
											A2($author$project$Update$SessionDetail$GotUserProfiles, url, result));
									}))),
							$author$project$Ports$inviteResult(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionDetailMsg(
											A2($author$project$Update$SessionDetail$InviteResult, url, result));
									}))),
							$author$project$Ports$invitationsReceived($author$project$Subscriptions$decodeInvitationsReceived),
							$author$project$Ports$sentInvitationsReceived($author$project$Subscriptions$decodeSentInvitationsReceived),
							$author$project$Ports$invitationAccepted(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$session,
								F2(
									function (url, result) {
										return $author$project$Msg$SessionDetailMsg(
											A2($author$project$Update$SessionDetail$InvitationAccepted, url, result));
									}))),
							$author$project$Ports$invitationDeclined(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionDetailMsg(
											A2($author$project$Update$SessionDetail$InvitationDeclined, url, result));
									}))),
							$author$project$Ports$sentInvitationCanceled(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionDetailMsg(
											A2($author$project$Update$SessionDetail$SentInvitationCanceled, url, result));
									}))),
							$author$project$Ports$racesReceived(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$raceList,
								F2(
									function (url, result) {
										return $author$project$Msg$RacesMsg(
											A2($author$project$Update$Races$GotRaces, url, result));
									}))),
							$author$project$Ports$raceUploaded(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$race,
								F2(
									function (url, result) {
										return $author$project$Msg$RacesMsg(
											A2($author$project$Update$Races$RaceUploaded, url, result));
									}))),
							$author$project$Ports$raceDownloaded(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$RacesMsg, $author$project$Update$Races$RaceDownloaded))),
							$author$project$Ports$raceDeleted(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$RacesMsg(
											A2($author$project$Update$Races$RaceDeleted, url, result));
									}))),
							$author$project$Ports$sessionRaceSet(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$RacesMsg(
											A2($author$project$Update$Races$SetupRaceResult, url, result));
									}))),
							$author$project$Ports$uploadAndSetSessionRaceResult(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$RacesMsg(
											A2($author$project$Update$Races$SetupRaceResult, url, result));
									}))),
							$author$project$Ports$playerReadyResult(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$PlayerReadyResult, url, result));
									}))),
							$author$project$Ports$sessionPlayerRaceReceived($author$project$Subscriptions$decodeSessionPlayerRace),
							$author$project$Ports$botPlayerAdded(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$AdminMsg(
											A2($author$project$Update$Admin$AddBotResult, url, result));
									}))),
							$author$project$Ports$botPlayerRemoved(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$AdminMsg(
											A2($author$project$Update$Admin$RemoveBotResult, url, result));
									}))),
							$author$project$Ports$switchToAIResult(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$AdminMsg(
											A2($author$project$Update$Admin$SwitchToAIResult, url, result));
									}))),
							$author$project$Ports$switchToHumanResult(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$AdminMsg(
											A2($author$project$Update$Admin$SwitchToHumanResult, url, result));
									}))),
							$author$project$Ports$playerControlReceived($author$project$Subscriptions$decodePlayerControlResult),
							$author$project$Ports$fileAccessesReceived($author$project$Subscriptions$decodeFileAccessesResult),
							$author$project$Ports$turnFailureReceived($author$project$Subscriptions$decodeTurnFailureResult),
							$author$project$Ports$turnUnblocked(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$AdminMsg(
											A2($author$project$Update$Admin$UnblockTurnResult, url, result));
									}))),
							$author$project$Ports$raceBuilderValidation(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$raceValidation,
								A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$RaceBuilderValidationReceived))),
							$author$project$Ports$raceTemplateReceived(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$raceConfig,
								A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$RaceTemplateLoaded))),
							$author$project$Ports$raceBuilderSaved(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$race,
								A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$RaceBuilderSaved))),
							$author$project$Ports$raceFileConfigLoaded(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$raceConfig,
								A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$RaceFileLoaded))),
							$author$project$Ports$rulesReceived($author$project$Subscriptions$decodeRulesReceived),
							$author$project$Ports$rulesSet(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$author$project$Api$Decode$rules,
								F2(
									function (url, result) {
										return $author$project$Msg$RulesMsg(
											A2($author$project$Update$Rules$RulesSet, url, result));
									}))),
							$author$project$Ports$gameStarted(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$GameStarted, url, result));
									}))),
							$author$project$Ports$playersReordered(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$DragDropMsg(
											A2($author$project$Update$DragDrop$PlayersReordered, url, result));
									}))),
							$author$project$Ports$serversReordered(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$DragDropMsg, $author$project$Update$DragDrop$ServersReordered))),
							$author$project$Ports$sessionsUpdated(
							A2($elm$core$Basics$composeL, $author$project$Msg$SessionsMsg, $author$project$Update$Sessions$SessionsUpdated)),
							$author$project$Ports$connectionChanged($author$project$Subscriptions$decodeConnectionChanged),
							$author$project$Ports$orderConflictReceived($author$project$Subscriptions$decodeOrderConflict),
							$author$project$Ports$notificationSession(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationSession)),
							$author$project$Ports$notificationInvitation(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationInvitation)),
							$author$project$Ports$notificationRace(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationRace)),
							$author$project$Ports$notificationRuleset(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationRuleset)),
							$author$project$Ports$notificationPlayerRace(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationPlayerRace)),
							$author$project$Ports$notificationSessionTurn($author$project$Subscriptions$decodeSessionTurnNotification),
							$author$project$Ports$notificationOrderStatus(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationOrderStatus)),
							$author$project$Ports$notificationFileAccess(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationFileAccess)),
							$author$project$Ports$notificationTurnFailure(
							$author$project$Subscriptions$decodeNotification($author$project$Update$Notifications$NotificationTurnFailure)),
							$author$project$Ports$notificationPendingRegistration($author$project$Subscriptions$decodePendingRegistrationNotification),
							$author$project$Ports$turnReceived($author$project$Subscriptions$decodeTurnReceived),
							$author$project$Ports$latestTurnReceived($author$project$Subscriptions$decodeLatestTurnReceived),
							$author$project$Ports$ordersStatusReceived($author$project$Subscriptions$decodeOrdersStatusReceived),
							$author$project$Ports$appSettingsReceived(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$GotAppSettings))),
							$author$project$Ports$serversDirSelected(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$ServersDirSelected))),
							$author$project$Ports$autoDownloadStarsSet(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$AutoDownloadStarsSet))),
							$author$project$Ports$zoomLevelSet(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$UIMsg, $author$project$Update$UI$ZoomLevelSet))),
							$author$project$Ports$useWineSet(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$UseWineSet))),
							$author$project$Ports$winePrefixesDirSelected(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$WinePrefixesDirSelected))),
							$author$project$Ports$wineInstallChecked(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$wineCheckResult,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$WineInstallChecked))),
							$author$project$Ports$ntvdmChecked(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$ntvdmCheckResult,
								A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$NtvdmChecked))),
							$author$project$Ports$enableBrowserStarsSet(
							A2(
								$author$project$Subscriptions$decodeResult,
								$author$project$Api$Decode$appSettings,
								A2($elm$core$Basics$composeL, $author$project$Msg$UIMsg, $author$project$Update$UI$EnableBrowserStarsSet))),
							$author$project$Ports$mapGenerated(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$string,
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$MapGenerated))),
							$author$project$Ports$mapSaved(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$MapSaved))),
							$author$project$Ports$animatedMapGenerated(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$string,
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$AnimatedMapGenerated))),
							$author$project$Ports$gifSaved(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$GifSaved))),
							$author$project$Ports$zoomKeyPressed($author$project$Subscriptions$decodeZoomKey),
							$author$project$Ports$resetApikeyResult(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$string,
								A2($elm$core$Basics$composeL, $author$project$Msg$AdminMsg, $author$project$Update$Admin$ResetApikeyResult))),
							$author$project$Ports$changeApikeyResult(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$string,
								A2($elm$core$Basics$composeL, $author$project$Msg$AdminMsg, $author$project$Update$Admin$ChangeApikeyResult))),
							$author$project$Ports$apiKeyReceived(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$string,
								F2(
									function (url, result) {
										return $author$project$Msg$AdminMsg(
											A2($author$project$Update$Admin$GotApiKey, url, result));
									}))),
							$author$project$Ports$launchStarsResult(
							A2(
								$author$project$Subscriptions$decodeResult,
								$elm$json$Json$Decode$succeed(0),
								A2($elm$core$Basics$composeL, $author$project$Msg$TurnFilesMsg, $author$project$Update$TurnFiles$LaunchStarsResult))),
							$author$project$Ports$hasStarsExeResult(
							A2(
								$author$project$Subscriptions$decodeResult,
								A4(
									$elm$json$Json$Decode$map3,
									F3(
										function (serverUrl, sessionId, hasStarsExe) {
											return {d3: hasStarsExe, fh: serverUrl, fk: sessionId};
										}),
									A2($elm$json$Json$Decode$field, 'serverUrl', $elm$json$Json$Decode$string),
									A2($elm$json$Json$Decode$field, 'sessionId', $elm$json$Json$Decode$string),
									A2($elm$json$Json$Decode$field, 'hasStarsExe', $elm$json$Json$Decode$bool)),
								A2($elm$core$Basics$composeL, $author$project$Msg$TurnFilesMsg, $author$project$Update$TurnFiles$GotHasStarsExe))),
							$author$project$Ports$sessionBackupDownloaded(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$SessionBackupDownloaded, url, result));
									}))),
							$author$project$Ports$historicBackupDownloaded(
							A2(
								$author$project$Subscriptions$decodeResultWithServerUrl,
								$elm$json$Json$Decode$succeed(0),
								F2(
									function (url, result) {
										return $author$project$Msg$SessionsMsg(
											A2($author$project$Update$Sessions$HistoricBackupDownloaded, url, result));
									}))),
							$author$project$Ports$escapePressed(
							function (_v0) {
								return $author$project$Msg$UIMsg($author$project$Update$UI$EscapePressed);
							})
						])))));
};
var $elm$core$Platform$Cmd$map = _Platform_map;
var $author$project$Model$UnblockTurnDialog = function (a) {
	return {$: 21, a: a};
};
var $elm$core$List$filter = F2(
	function (isGood, list) {
		return A3(
			$elm$core$List$foldr,
			F2(
				function (x, xs) {
					return isGood(x) ? A2($elm$core$List$cons, x, xs) : xs;
				}),
			_List_Nil,
			list);
	});
var $author$project$Api$TurnFailure$blockingPlayers = function (failure) {
	return A2(
		$elm$core$List$filterMap,
		function ($) {
			return $.eS;
		},
		A2(
			$elm$core$List$filter,
			function ($) {
				return $.a5;
			},
			failure.a3));
};
var $elm$core$Set$Set_elm_builtin = $elm$core$Basics$identity;
var $elm$core$Set$empty = $elm$core$Dict$empty;
var $elm$core$Set$insert = F2(
	function (key, _v0) {
		var dict = _v0;
		return A3($elm$core$Dict$insert, key, 0, dict);
	});
var $elm$core$Set$fromList = function (list) {
	return A3($elm$core$List$foldl, $elm$core$Set$insert, $elm$core$Set$empty, list);
};
var $author$project$Model$emptyUnblockTurnForm = F2(
	function (sessionId, failure) {
		return {
			bl: $elm$core$Set$fromList(
				$author$project$Api$TurnFailure$blockingPlayers(failure)),
			dN: $elm$core$Maybe$Nothing,
			bq: failure,
			fk: sessionId,
			e: false
		};
	});
var $author$project$Model$AddBotDialog = function (a) {
	return {$: 18, a: a};
};
var $author$project$Ports$getSession = _Platform_outgoingPort('getSession', $elm$core$Basics$identity);
var $elm$json$Json$Encode$object = function (pairs) {
	return _Json_wrap(
		A3(
			$elm$core$List$foldl,
			F2(
				function (_v0, obj) {
					var k = _v0.a;
					var v = _v0.b;
					return A3(_Json_addField, k, v, obj);
				}),
			_Json_emptyObject(0),
			pairs));
};
var $elm$json$Json$Encode$string = _Json_wrap;
var $author$project$Update$Admin$handleAddBotResult = F3(
	function (model, serverUrl, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 18)) {
			var form = _v0.a.a;
			if (!result.$) {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bk: $elm$core$Maybe$Nothing}),
					$author$project$Ports$getSession(
						$elm$json$Json$Encode$object(
							_List_fromArray(
								[
									_Utils_Tuple2(
									'serverUrl',
									$elm$json$Json$Encode$string(serverUrl)),
									_Utils_Tuple2(
									'sessionId',
									$elm$json$Json$Encode$string(form.fk))
								]))));
			} else {
				var err = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$AddBotDialog(
									_Utils_update(
										form,
										{
											dN: $elm$core$Maybe$Just(err),
											e: false
										})))
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ApproveComplete = function (a) {
	return {$: 4, a: a};
};
var $author$project$Model$ApproveError = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Model$UsersListDialog = function (a) {
	return {$: 14, a: a};
};
var $author$project$Ports$getUserProfiles = _Platform_outgoingPort('getUserProfiles', $elm$json$Json$Encode$string);
var $elm$core$Basics$neq = _Utils_notEqual;
var $author$project$Update$Admin$handleApproveRegistrationResult = F3(
	function (model, serverUrl, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			if (!result.$) {
				var nickname = function () {
					var _v3 = state.cc;
					if (_v3.$ === 3) {
						var n = _v3.b;
						return n;
					} else {
						return 'User';
					}
				}();
				var approvedUserId = function () {
					var _v2 = state.cc;
					if (_v2.$ === 3) {
						var uid = _v2.a;
						return uid;
					} else {
						return '';
					}
				}();
				var updatedPending = A2(
					$elm$core$List$filter,
					function (u) {
						return !_Utils_eq(u.d9, approvedUserId);
					},
					state.ce);
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{
											cc: $author$project$Model$ApproveComplete(nickname),
											ce: updatedPending
										})))
						}),
					$author$project$Ports$getUserProfiles(serverUrl));
			} else {
				var err = result.a;
				var nickname = function () {
					var _v4 = state.cc;
					if (_v4.$ === 3) {
						var n = _v4.b;
						return n;
					} else {
						return 'User';
					}
				}();
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{
											cc: A2($author$project$Model$ApproveError, nickname, err)
										})))
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$NoPendingAction = {$: 0};
var $author$project$Update$Admin$handleCancelApproveRegistration = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 14)) {
		var state = _v0.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{cc: $author$project$Model$NoPendingAction})))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Admin$handleCancelChangeApikey = function (model) {
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{bk: $elm$core$Maybe$Nothing}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Model$NoDelete = {$: 0};
var $author$project$Update$Admin$handleCancelDeleteUser = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 14)) {
		var state = _v0.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{bi: $author$project$Model$NoDelete})))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Admin$handleCancelRejectRegistration = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 14)) {
		var state = _v0.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{cc: $author$project$Model$NoPendingAction})))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$NoReset = {$: 0};
var $author$project$Update$Admin$handleCancelResetApikey = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 14)) {
		var state = _v0.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{cv: $author$project$Model$NoReset})))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$ChangeApikeyDialog = function (a) {
	return {$: 16, a: a};
};
var $author$project$Model$ChangeComplete = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Admin$handleChangeApikeyResult = F2(
	function (model, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 16)) {
			if (!result.$) {
				var newApikey = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$ChangeApikeyDialog(
									$author$project$Model$ChangeComplete(newApikey)))
						}),
					$elm$core$Platform$Cmd$none);
			} else {
				var err = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Nothing,
							dN: $elm$core$Maybe$Just(err)
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleCloseRegistrationMessage = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 14)) {
		var state = _v0.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{cc: $author$project$Model$NoPendingAction})))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$ConfirmingApprove = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Update$Admin$handleConfirmApproveRegistration = F3(
	function (model, userId, nickname) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cc: A2($author$project$Model$ConfirmingApprove, userId, nickname)
									})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ConfirmingDelete = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Update$Admin$handleConfirmDeleteUser = F3(
	function (model, userId, nickname) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										bi: A2($author$project$Model$ConfirmingDelete, userId, nickname)
									})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ConfirmingReject = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$Update$Admin$handleConfirmRejectRegistration = F3(
	function (model, userId, nickname) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cc: A2($author$project$Model$ConfirmingReject, userId, nickname)
									})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ConfirmingReset = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $elm$core$List$head = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(x);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Maybe$map = F2(
	function (f, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return $elm$core$Maybe$Just(
				f(value));
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$core$Maybe$withDefault = F2(
	function (_default, maybe) {
		if (!maybe.$) {
			var value = maybe.a;
			return value;
		} else {
			return _default;
		}
	});
var $author$project$Update$Admin$handleConfirmResetApikey = F2(
	function (model, userId) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			var nickname = A2(
				$elm$core$Maybe$withDefault,
				userId,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.b$;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (u) {
								return _Utils_eq(u.d9, userId);
							},
							state.c8))));
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cv: A2($author$project$Model$ConfirmingReset, userId, nickname)
									})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$getApiKey = _Platform_outgoingPort('getApiKey', $elm$json$Json$Encode$string);
var $author$project$Update$Admin$handleCopyApiKey = F2(
	function (model, serverUrl) {
		return _Utils_Tuple2(
			model,
			$author$project$Ports$getApiKey(serverUrl));
	});
var $author$project$Ports$copyToClipboard = _Platform_outgoingPort('copyToClipboard', $elm$json$Json$Encode$string);
var $author$project$Update$Admin$handleCopyToClipboard = F2(
	function (model, text) {
		return _Utils_Tuple2(
			model,
			$author$project$Ports$copyToClipboard(text));
	});
var $author$project$Model$CreateUserDialog = function (a) {
	return {$: 15, a: a};
};
var $author$project$Update$Admin$handleCreateUserResult = F3(
	function (model, serverUrl, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 15)) {
			var form = _v0.a.a;
			if (!result.$) {
				var user = result.a;
				var createdProfile = {dK: user.dK, d9: user.d9, ei: false, bU: $elm$core$Maybe$Nothing, b$: user.b$, aT: 0};
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$CreateUserDialog(
									_Utils_update(
										form,
										{
											bd: $elm$core$Maybe$Just(createdProfile),
											e: false
										})))
						}),
					$author$project$Ports$getUserProfiles(serverUrl));
			} else {
				var err = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$CreateUserDialog(
									_Utils_update(
										form,
										{
											dN: $elm$core$Maybe$Just(err),
											e: false
										})))
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$DeleteError = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Update$Admin$handleDeleteUserResult = F3(
	function (model, serverUrl, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			if (!result.$) {
				var deletedUserId = function () {
					var _v2 = state.bi;
					if (_v2.$ === 2) {
						var uid = _v2.a;
						return uid;
					} else {
						return '';
					}
				}();
				var updatedUsers = A2(
					$elm$core$List$filter,
					function (u) {
						return !_Utils_eq(u.d9, deletedUserId);
					},
					state.c8);
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{bi: $author$project$Model$NoDelete, c8: updatedUsers})))
						}),
					$author$project$Ports$getUserProfiles(serverUrl));
			} else {
				var err = result.a;
				var nickname = function () {
					var _v3 = state.bi;
					if (_v3.$ === 2) {
						var n = _v3.b;
						return n;
					} else {
						return 'User';
					}
				}();
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{
											bi: A2($author$project$Model$DeleteError, nickname, err)
										})))
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$HideToast = {$: 43};
var $elm$core$Process$sleep = _Process_sleep;
var $author$project$Update$Admin$handleGotApiKey = F2(
	function (model, result) {
		if (!result.$) {
			var apiKey = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						c5: $elm$core$Maybe$Just('API key copied to clipboard')
					}),
				$elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[
							$author$project$Ports$copyToClipboard(apiKey),
							A2(
							$elm$core$Task$perform,
							function (_v1) {
								return $author$project$Update$Admin$HideToast;
							},
							$elm$core$Process$sleep(3000))
						])));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$Disconnected = {$: 0};
var $author$project$Model$emptyServerData = {a2: false, an: $author$project$Model$Disconnected, br: $elm$core$Maybe$Nothing, bs: false, bL: _List_Nil, bR: $elm$core$Maybe$Nothing, bS: $elm$core$Maybe$Nothing, b5: $elm$core$Dict$empty, cd: 0, cp: _List_Nil, cH: _List_Nil, cL: $elm$core$Dict$empty, cN: $elm$core$Dict$empty, cO: $elm$core$Dict$empty, cP: $elm$core$Dict$empty, cQ: $elm$core$Dict$empty, cR: $elm$core$Dict$empty, cS: $elm$core$Dict$empty, cT: $elm$core$Dict$empty, cU: _List_Nil, c7: _List_Nil};
var $author$project$Model$getServerData = F2(
	function (serverUrl, data) {
		return A2(
			$elm$core$Maybe$withDefault,
			$author$project$Model$emptyServerData,
			A2($elm$core$Dict$get, serverUrl, data));
	});
var $author$project$Model$updateServerData = F3(
	function (serverUrl, updater, data) {
		var current = A2($author$project$Model$getServerData, serverUrl, data);
		return A3(
			$elm$core$Dict$insert,
			serverUrl,
			updater(current),
			data);
	});
var $author$project$Update$Admin$handleGotPendingRegistrations = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var pendingList = result.a;
			var updatedServerData = A3(
				$author$project$Model$updateServerData,
				serverUrl,
				function (sd) {
					return _Utils_update(
						sd,
						{
							cd: $elm$core$List$length(pendingList)
						});
				},
				model.aQ);
			var pendingProfiles = A2(
				$elm$core$List$map,
				function (p) {
					return {dK: p.dK, d9: p.d9, ei: false, bU: p.bU, b$: p.b$, aT: 0};
				},
				pendingList);
			var updatedDialog = function () {
				var _v1 = model.bk;
				if ((!_v1.$) && (_v1.a.$ === 14)) {
					var state = _v1.a.a;
					return $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{ce: pendingProfiles})));
				} else {
					var other = _v1;
					return other;
				}
			}();
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{bk: updatedDialog, aQ: updatedServerData}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $elm$core$Dict$getMin = function (dict) {
	getMin:
	while (true) {
		if ((dict.$ === -1) && (dict.d.$ === -1)) {
			var left = dict.d;
			var $temp$dict = left;
			dict = $temp$dict;
			continue getMin;
		} else {
			return dict;
		}
	}
};
var $elm$core$Dict$moveRedLeft = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.e.d.$ === -1) && (!dict.e.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var lLeft = _v1.d;
			var lRight = _v1.e;
			var _v2 = dict.e;
			var rClr = _v2.a;
			var rK = _v2.b;
			var rV = _v2.c;
			var rLeft = _v2.d;
			var _v3 = rLeft.a;
			var rlK = rLeft.b;
			var rlV = rLeft.c;
			var rlL = rLeft.d;
			var rlR = rLeft.e;
			var rRight = _v2.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				rlK,
				rlV,
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					rlL),
				A5($elm$core$Dict$RBNode_elm_builtin, 1, rK, rV, rlR, rRight));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v4 = dict.d;
			var lClr = _v4.a;
			var lK = _v4.b;
			var lV = _v4.c;
			var lLeft = _v4.d;
			var lRight = _v4.e;
			var _v5 = dict.e;
			var rClr = _v5.a;
			var rK = _v5.b;
			var rV = _v5.c;
			var rLeft = _v5.d;
			var rRight = _v5.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$moveRedRight = function (dict) {
	if (((dict.$ === -1) && (dict.d.$ === -1)) && (dict.e.$ === -1)) {
		if ((dict.d.d.$ === -1) && (!dict.d.d.a)) {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v1 = dict.d;
			var lClr = _v1.a;
			var lK = _v1.b;
			var lV = _v1.c;
			var _v2 = _v1.d;
			var _v3 = _v2.a;
			var llK = _v2.b;
			var llV = _v2.c;
			var llLeft = _v2.d;
			var llRight = _v2.e;
			var lRight = _v1.e;
			var _v4 = dict.e;
			var rClr = _v4.a;
			var rK = _v4.b;
			var rV = _v4.c;
			var rLeft = _v4.d;
			var rRight = _v4.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				0,
				lK,
				lV,
				A5($elm$core$Dict$RBNode_elm_builtin, 1, llK, llV, llLeft, llRight),
				A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					lRight,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight)));
		} else {
			var clr = dict.a;
			var k = dict.b;
			var v = dict.c;
			var _v5 = dict.d;
			var lClr = _v5.a;
			var lK = _v5.b;
			var lV = _v5.c;
			var lLeft = _v5.d;
			var lRight = _v5.e;
			var _v6 = dict.e;
			var rClr = _v6.a;
			var rK = _v6.b;
			var rV = _v6.c;
			var rLeft = _v6.d;
			var rRight = _v6.e;
			if (clr === 1) {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			} else {
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					1,
					k,
					v,
					A5($elm$core$Dict$RBNode_elm_builtin, 0, lK, lV, lLeft, lRight),
					A5($elm$core$Dict$RBNode_elm_builtin, 0, rK, rV, rLeft, rRight));
			}
		}
	} else {
		return dict;
	}
};
var $elm$core$Dict$removeHelpPrepEQGT = F7(
	function (targetKey, dict, color, key, value, left, right) {
		if ((left.$ === -1) && (!left.a)) {
			var _v1 = left.a;
			var lK = left.b;
			var lV = left.c;
			var lLeft = left.d;
			var lRight = left.e;
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				lK,
				lV,
				lLeft,
				A5($elm$core$Dict$RBNode_elm_builtin, 0, key, value, lRight, right));
		} else {
			_v2$2:
			while (true) {
				if ((right.$ === -1) && (right.a === 1)) {
					if (right.d.$ === -1) {
						if (right.d.a === 1) {
							var _v3 = right.a;
							var _v4 = right.d;
							var _v5 = _v4.a;
							return $elm$core$Dict$moveRedRight(dict);
						} else {
							break _v2$2;
						}
					} else {
						var _v6 = right.a;
						var _v7 = right.d;
						return $elm$core$Dict$moveRedRight(dict);
					}
				} else {
					break _v2$2;
				}
			}
			return dict;
		}
	});
var $elm$core$Dict$removeMin = function (dict) {
	if ((dict.$ === -1) && (dict.d.$ === -1)) {
		var color = dict.a;
		var key = dict.b;
		var value = dict.c;
		var left = dict.d;
		var lColor = left.a;
		var lLeft = left.d;
		var right = dict.e;
		if (lColor === 1) {
			if ((lLeft.$ === -1) && (!lLeft.a)) {
				var _v3 = lLeft.a;
				return A5(
					$elm$core$Dict$RBNode_elm_builtin,
					color,
					key,
					value,
					$elm$core$Dict$removeMin(left),
					right);
			} else {
				var _v4 = $elm$core$Dict$moveRedLeft(dict);
				if (_v4.$ === -1) {
					var nColor = _v4.a;
					var nKey = _v4.b;
					var nValue = _v4.c;
					var nLeft = _v4.d;
					var nRight = _v4.e;
					return A5(
						$elm$core$Dict$balance,
						nColor,
						nKey,
						nValue,
						$elm$core$Dict$removeMin(nLeft),
						nRight);
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			}
		} else {
			return A5(
				$elm$core$Dict$RBNode_elm_builtin,
				color,
				key,
				value,
				$elm$core$Dict$removeMin(left),
				right);
		}
	} else {
		return $elm$core$Dict$RBEmpty_elm_builtin;
	}
};
var $elm$core$Dict$removeHelp = F2(
	function (targetKey, dict) {
		if (dict.$ === -2) {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		} else {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_cmp(targetKey, key) < 0) {
				if ((left.$ === -1) && (left.a === 1)) {
					var _v4 = left.a;
					var lLeft = left.d;
					if ((lLeft.$ === -1) && (!lLeft.a)) {
						var _v6 = lLeft.a;
						return A5(
							$elm$core$Dict$RBNode_elm_builtin,
							color,
							key,
							value,
							A2($elm$core$Dict$removeHelp, targetKey, left),
							right);
					} else {
						var _v7 = $elm$core$Dict$moveRedLeft(dict);
						if (_v7.$ === -1) {
							var nColor = _v7.a;
							var nKey = _v7.b;
							var nValue = _v7.c;
							var nLeft = _v7.d;
							var nRight = _v7.e;
							return A5(
								$elm$core$Dict$balance,
								nColor,
								nKey,
								nValue,
								A2($elm$core$Dict$removeHelp, targetKey, nLeft),
								nRight);
						} else {
							return $elm$core$Dict$RBEmpty_elm_builtin;
						}
					}
				} else {
					return A5(
						$elm$core$Dict$RBNode_elm_builtin,
						color,
						key,
						value,
						A2($elm$core$Dict$removeHelp, targetKey, left),
						right);
				}
			} else {
				return A2(
					$elm$core$Dict$removeHelpEQGT,
					targetKey,
					A7($elm$core$Dict$removeHelpPrepEQGT, targetKey, dict, color, key, value, left, right));
			}
		}
	});
var $elm$core$Dict$removeHelpEQGT = F2(
	function (targetKey, dict) {
		if (dict.$ === -1) {
			var color = dict.a;
			var key = dict.b;
			var value = dict.c;
			var left = dict.d;
			var right = dict.e;
			if (_Utils_eq(targetKey, key)) {
				var _v1 = $elm$core$Dict$getMin(right);
				if (_v1.$ === -1) {
					var minKey = _v1.b;
					var minValue = _v1.c;
					return A5(
						$elm$core$Dict$balance,
						color,
						minKey,
						minValue,
						left,
						$elm$core$Dict$removeMin(right));
				} else {
					return $elm$core$Dict$RBEmpty_elm_builtin;
				}
			} else {
				return A5(
					$elm$core$Dict$balance,
					color,
					key,
					value,
					left,
					A2($elm$core$Dict$removeHelp, targetKey, right));
			}
		} else {
			return $elm$core$Dict$RBEmpty_elm_builtin;
		}
	});
var $elm$core$Dict$remove = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$removeHelp, key, dict);
		if ((_v0.$ === -1) && (!_v0.a)) {
			var _v1 = _v0.a;
			var k = _v0.b;
			var v = _v0.c;
			var l = _v0.d;
			var r = _v0.e;
			return A5($elm$core$Dict$RBNode_elm_builtin, 1, k, v, l, r);
		} else {
			var x = _v0;
			return x;
		}
	});
var $elm$core$Dict$update = F3(
	function (targetKey, alter, dictionary) {
		var _v0 = alter(
			A2($elm$core$Dict$get, targetKey, dictionary));
		if (!_v0.$) {
			var value = _v0.a;
			return A3($elm$core$Dict$insert, targetKey, value, dictionary);
		} else {
			return A2($elm$core$Dict$remove, targetKey, dictionary);
		}
	});
var $author$project$Update$Admin$handleGotPlayerControl = F4(
	function (model, serverUrl, sessionId, result) {
		if (!result.$) {
			var controlList = result.a;
			var updateServerData = function (serverData) {
				return _Utils_update(
					serverData,
					{
						cP: A3($elm$core$Dict$insert, sessionId, controlList, serverData.cP)
					});
			};
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$elm$core$Dict$update,
							serverUrl,
							$elm$core$Maybe$map(updateServerData),
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Helpers$setTurnFailure = F4(
	function (serverUrl, sessionId, maybeFailure, model) {
		return _Utils_update(
			model,
			{
				aQ: A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						return _Utils_update(
							sd,
							{
								cS: A3(
									$elm$core$Dict$update,
									sessionId,
									function (_v0) {
										return maybeFailure;
									},
									sd.cS)
							});
					},
					model.aQ)
			});
	});
var $author$project$Update$Admin$handleGotTurnFailure = F4(
	function (model, serverUrl, sessionId, result) {
		if (!result.$) {
			var maybeFailure = result.a;
			return _Utils_Tuple2(
				A4($author$project$Update$Helpers$setTurnFailure, serverUrl, sessionId, maybeFailure, model),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleHideUserMenu = function (model) {
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{cV: false}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Api$BotRace$Random = 0;
var $author$project$Api$BotLevel$Standard = 2;
var $author$project$Model$emptyAddBotForm = function (sessionId) {
	return {dN: $elm$core$Maybe$Nothing, cB: 2, cC: 0, fk: sessionId, e: false};
};
var $author$project$Update$Admin$handleOpenAddBotDialog = F2(
	function (model, sessionId) {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$AddBotDialog(
							$author$project$Model$emptyAddBotForm(sessionId)))
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Model$ConfirmingChange = {$: 0};
var $author$project$Update$Admin$handleOpenChangeApikeyDialog = function (model) {
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{
				bk: $elm$core$Maybe$Just(
					$author$project$Model$ChangeApikeyDialog($author$project$Model$ConfirmingChange)),
				cV: false
			}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Model$emptyCreateUserForm = {bd: $elm$core$Maybe$Nothing, dK: '', dN: $elm$core$Maybe$Nothing, b$: '', e: false};
var $author$project$Update$Admin$handleOpenCreateUserDialog = function (model) {
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{
				bk: $elm$core$Maybe$Just(
					$author$project$Model$CreateUserDialog($author$project$Model$emptyCreateUserForm))
			}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Ports$openStarsBrowserWindow = _Platform_outgoingPort('openStarsBrowserWindow', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleOpenStarsBrowser = F3(
	function (model, serverUrl, sessionId) {
		return _Utils_Tuple2(
			model,
			$author$project$Ports$openStarsBrowserWindow(
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'serverUrl',
							$elm$json$Json$Encode$string(serverUrl)),
							_Utils_Tuple2(
							'sessionId',
							$elm$json$Json$Encode$string(sessionId))
						]))));
	});
var $author$project$Model$SwitchToAIDialog = function (a) {
	return {$: 19, a: a};
};
var $author$project$Api$AIType$HE = 0;
var $author$project$Model$emptySwitchToAIForm = F3(
	function (sessionId, playerOrder, nickname) {
		return {dN: $elm$core$Maybe$Nothing, b$: nickname, eS: playerOrder, cA: 0, fk: sessionId, e: false};
	});
var $author$project$Update$Admin$handleOpenSwitchToAIDialog = F4(
	function (model, sessionId, playerOrder, nickname) {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$SwitchToAIDialog(
							A3($author$project$Model$emptySwitchToAIForm, sessionId, playerOrder, nickname)))
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Model$UsersPane = 0;
var $author$project$Model$emptyUsersListState = F2(
	function (currentUserId, users) {
		return {
			aY: 0,
			be: currentUserId,
			bi: $author$project$Model$NoDelete,
			bt: '',
			cc: $author$project$Model$NoPendingAction,
			ce: _List_Nil,
			cv: $author$project$Model$NoReset,
			c8: A2(
				$elm$core$List$filter,
				function (u) {
					return !(!u.aT);
				},
				users)
		};
	});
var $author$project$Ports$getPendingRegistrations = _Platform_outgoingPort('getPendingRegistrations', $elm$json$Json$Encode$string);
var $author$project$Update$Admin$handleOpenUsersListDialog = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		var serverData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
		var currentUserId = function () {
			var _v1 = serverData.an;
			if (_v1.$ === 2) {
				var info = _v1.a;
				return info.fO;
			} else {
				return '';
			}
		}();
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							A2($author$project$Model$emptyUsersListState, currentUserId, serverData.c7)))
				}),
			$elm$core$Platform$Cmd$batch(
				_List_fromArray(
					[
						$author$project$Ports$getUserProfiles(serverUrl),
						$author$project$Ports$getPendingRegistrations(serverUrl)
					])));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$RejectError = F2(
	function (a, b) {
		return {$: 8, a: a, b: b};
	});
var $author$project$Update$Admin$handleRejectRegistrationResult = F2(
	function (model, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			if (!result.$) {
				var rejectedUserId = function () {
					var _v2 = state.cc;
					if (_v2.$ === 7) {
						var uid = _v2.a;
						return uid;
					} else {
						return '';
					}
				}();
				var updatedPending = A2(
					$elm$core$List$filter,
					function (u) {
						return !_Utils_eq(u.d9, rejectedUserId);
					},
					state.ce);
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{cc: $author$project$Model$NoPendingAction, ce: updatedPending})))
						}),
					$elm$core$Platform$Cmd$none);
			} else {
				var err = result.a;
				var nickname = function () {
					var _v3 = state.cc;
					if (_v3.$ === 7) {
						var n = _v3.b;
						return n;
					} else {
						return 'User';
					}
				}();
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{
											cc: A2($author$project$Model$RejectError, nickname, err)
										})))
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$removeBotPlayer = _Platform_outgoingPort('removeBotPlayer', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleRemoveBotPlayer = F3(
	function (model, sessionId, playerRaceId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$removeBotPlayer(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId)),
								_Utils_Tuple2(
								'playerRaceId',
								$elm$json$Json$Encode$string(playerRaceId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$getSessions = _Platform_outgoingPort('getSessions', $elm$json$Json$Encode$string);
var $author$project$Update$Admin$handleRemoveBotResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				model,
				$author$project$Ports$getSessions(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ResetComplete = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Update$Admin$handleResetApikeyResult = F2(
	function (model, result) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			if (!result.$) {
				var newApikey = result.a;
				var nickname = function () {
					var _v2 = state.cv;
					switch (_v2.$) {
						case 2:
							var n = _v2.b;
							return n;
						case 1:
							var n = _v2.b;
							return n;
						default:
							return 'User';
					}
				}();
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{
											cv: A2($author$project$Model$ResetComplete, nickname, newApikey)
										})))
						}),
					$elm$core$Platform$Cmd$none);
			} else {
				var err = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{cv: $author$project$Model$NoReset}))),
							dN: $elm$core$Maybe$Just(err)
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleSelectAIType = F2(
	function (model, aiType) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 19)) {
			var form = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$SwitchToAIDialog(
								_Utils_update(
									form,
									{cA: aiType})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleSelectBotLevel = F2(
	function (model, level) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 18)) {
			var form = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$AddBotDialog(
								_Utils_update(
									form,
									{cB: level})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleSelectBotRace = F2(
	function (model, race) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 18)) {
			var form = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$AddBotDialog(
								_Utils_update(
									form,
									{cC: race})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$addBotPlayer = _Platform_outgoingPort('addBotPlayer', $elm$core$Basics$identity);
var $elm$json$Json$Encode$int = _Json_wrap;
var $author$project$Api$BotLevel$toInt = function (level) {
	switch (level) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		default:
			return 4;
	}
};
var $author$project$Api$BotRace$toInt = function (race) {
	switch (race) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		case 4:
			return 4;
		case 5:
			return 5;
		default:
			return 6;
	}
};
var $author$project$Update$Admin$handleSubmitAddBot = function (model) {
	var _v0 = _Utils_Tuple2(model.bk, model.aP);
	if (((!_v0.a.$) && (_v0.a.a.$ === 18)) && (!_v0.b.$)) {
		var form = _v0.a.a.a;
		var serverUrl = _v0.b.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$AddBotDialog(
							_Utils_update(
								form,
								{dN: $elm$core$Maybe$Nothing, e: true})))
				}),
			$author$project$Ports$addBotPlayer(
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'serverUrl',
							$elm$json$Json$Encode$string(serverUrl)),
							_Utils_Tuple2(
							'sessionId',
							$elm$json$Json$Encode$string(form.fk)),
							_Utils_Tuple2(
							'raceId',
							$elm$json$Json$Encode$string(
								$elm$core$String$fromInt(
									$author$project$Api$BotRace$toInt(form.cC)))),
							_Utils_Tuple2(
							'botLevel',
							$elm$json$Json$Encode$int(
								$author$project$Api$BotLevel$toInt(form.cB)))
						]))));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$ApprovingUser = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Api$Encode$approveRegistration = F2(
	function (serverUrl, userId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'userId',
					$elm$json$Json$Encode$string(userId))
				]));
	});
var $author$project$Ports$approveRegistration = _Platform_outgoingPort('approveRegistration', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSubmitApproveRegistration = F2(
	function (model, userId) {
		var _v0 = _Utils_Tuple2(model.aP, model.bk);
		if (((!_v0.a.$) && (!_v0.b.$)) && (_v0.b.a.$ === 14)) {
			var serverUrl = _v0.a.a;
			var state = _v0.b.a.a;
			var nickname = A2(
				$elm$core$Maybe$withDefault,
				userId,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.b$;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (u) {
								return _Utils_eq(u.d9, userId);
							},
							state.ce))));
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cc: A2($author$project$Model$ApprovingUser, userId, nickname)
									})))
					}),
				$author$project$Ports$approveRegistration(
					A2($author$project$Api$Encode$approveRegistration, serverUrl, userId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ChangingApikey = {$: 1};
var $author$project$Ports$changeMyApikey = _Platform_outgoingPort('changeMyApikey', $elm$json$Json$Encode$string);
var $author$project$Update$Admin$handleSubmitChangeApikey = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$ChangeApikeyDialog($author$project$Model$ChangingApikey))
				}),
			$author$project$Ports$changeMyApikey(serverUrl));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Api$Encode$createUser = F3(
	function (serverUrl, nickname, email) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'nickname',
					$elm$json$Json$Encode$string(nickname)),
					_Utils_Tuple2(
					'email',
					$elm$json$Json$Encode$string(email))
				]));
	});
var $author$project$Ports$createUser = _Platform_outgoingPort('createUser', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSubmitCreateUser = function (model) {
	var _v0 = _Utils_Tuple2(model.bk, model.aP);
	if (((!_v0.a.$) && (_v0.a.a.$ === 15)) && (!_v0.b.$)) {
		var form = _v0.a.a.a;
		var serverUrl = _v0.b.a;
		return ($elm$core$String$isEmpty(form.b$) || $elm$core$String$isEmpty(form.dK)) ? _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$CreateUserDialog(
							_Utils_update(
								form,
								{
									dN: $elm$core$Maybe$Just('Nickname and email are required')
								})))
				}),
			$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$CreateUserDialog(
							_Utils_update(
								form,
								{dN: $elm$core$Maybe$Nothing, e: true})))
				}),
			$author$project$Ports$createUser(
				A3($author$project$Api$Encode$createUser, serverUrl, form.b$, form.dK)));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$DeletingUser = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Api$Encode$deleteUser = F2(
	function (serverUrl, userId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'userId',
					$elm$json$Json$Encode$string(userId))
				]));
	});
var $author$project$Ports$deleteUser = _Platform_outgoingPort('deleteUser', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSubmitDeleteUser = F2(
	function (model, userId) {
		var _v0 = _Utils_Tuple2(model.aP, model.bk);
		if (((!_v0.a.$) && (!_v0.b.$)) && (_v0.b.a.$ === 14)) {
			var serverUrl = _v0.a.a;
			var state = _v0.b.a.a;
			var nickname = A2(
				$elm$core$Maybe$withDefault,
				userId,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.b$;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (u) {
								return _Utils_eq(u.d9, userId);
							},
							state.c8))));
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										bi: A2($author$project$Model$DeletingUser, userId, nickname)
									})))
					}),
				$author$project$Ports$deleteUser(
					A2($author$project$Api$Encode$deleteUser, serverUrl, userId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$RejectingUser = F2(
	function (a, b) {
		return {$: 7, a: a, b: b};
	});
var $author$project$Api$Encode$rejectRegistration = F2(
	function (serverUrl, userId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'userId',
					$elm$json$Json$Encode$string(userId))
				]));
	});
var $author$project$Ports$rejectRegistration = _Platform_outgoingPort('rejectRegistration', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSubmitRejectRegistration = F2(
	function (model, userId) {
		var _v0 = _Utils_Tuple2(model.aP, model.bk);
		if (((!_v0.a.$) && (!_v0.b.$)) && (_v0.b.a.$ === 14)) {
			var serverUrl = _v0.a.a;
			var state = _v0.b.a.a;
			var nickname = A2(
				$elm$core$Maybe$withDefault,
				userId,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.b$;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (u) {
								return _Utils_eq(u.d9, userId);
							},
							state.ce))));
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cc: A2($author$project$Model$RejectingUser, userId, nickname)
									})))
					}),
				$author$project$Ports$rejectRegistration(
					A2($author$project$Api$Encode$rejectRegistration, serverUrl, userId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ResettingApikey = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Ports$resetUserApikey = _Platform_outgoingPort('resetUserApikey', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSubmitResetApikey = F2(
	function (model, userId) {
		var _v0 = _Utils_Tuple2(model.bk, model.aP);
		if (((!_v0.a.$) && (_v0.a.a.$ === 14)) && (!_v0.b.$)) {
			var state = _v0.a.a.a;
			var serverUrl = _v0.b.a;
			var nickname = A2(
				$elm$core$Maybe$withDefault,
				userId,
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.b$;
					},
					$elm$core$List$head(
						A2(
							$elm$core$List$filter,
							function (u) {
								return _Utils_eq(u.d9, userId);
							},
							state.c8))));
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cv: A2($author$project$Model$ResettingApikey, userId, nickname)
									})))
					}),
				$author$project$Ports$resetUserApikey(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'userId',
								$elm$json$Json$Encode$string(userId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$switchPlayerToAI = _Platform_outgoingPort('switchPlayerToAI', $elm$core$Basics$identity);
var $author$project$Api$AIType$toString = function (aiType) {
	switch (aiType) {
		case 0:
			return 'HE';
		case 1:
			return 'SS';
		case 2:
			return 'IS';
		case 3:
			return 'CA';
		case 4:
			return 'PP';
		default:
			return 'AR';
	}
};
var $author$project$Update$Admin$handleSubmitSwitchToAI = function (model) {
	var _v0 = _Utils_Tuple2(model.aP, model.bk);
	if (((!_v0.a.$) && (!_v0.b.$)) && (_v0.b.a.$ === 19)) {
		var serverUrl = _v0.a.a;
		var form = _v0.b.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$SwitchToAIDialog(
							_Utils_update(
								form,
								{dN: $elm$core$Maybe$Nothing, e: true})))
				}),
			$author$project$Ports$switchPlayerToAI(
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'serverUrl',
							$elm$json$Json$Encode$string(serverUrl)),
							_Utils_Tuple2(
							'sessionId',
							$elm$json$Json$Encode$string(form.fk)),
							_Utils_Tuple2(
							'playerOrder',
							$elm$json$Json$Encode$int(form.eS)),
							_Utils_Tuple2(
							'aiType',
							$elm$json$Json$Encode$string(
								$author$project$Api$AIType$toString(form.cA)))
						]))));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $elm$json$Json$Encode$list = F2(
	function (func, entries) {
		return _Json_wrap(
			A3(
				$elm$core$List$foldl,
				_Json_addEntry(func),
				_Json_emptyArray(0),
				entries));
	});
var $author$project$Api$Encode$unblockTurn = F4(
	function (serverUrl, sessionId, year, discardOrders) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'year',
					$elm$json$Json$Encode$int(year)),
					_Utils_Tuple2(
					'discardOrders',
					A2($elm$json$Json$Encode$list, $elm$json$Json$Encode$int, discardOrders))
				]));
	});
var $author$project$Ports$unblockTurn = _Platform_outgoingPort('unblockTurn', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSubmitUnblockTurn = function (model) {
	var _v0 = _Utils_Tuple2(model.aP, model.bk);
	if (((!_v0.a.$) && (!_v0.b.$)) && (_v0.b.a.$ === 21)) {
		var serverUrl = _v0.a.a;
		var form = _v0.b.a.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UnblockTurnDialog(
							_Utils_update(
								form,
								{dN: $elm$core$Maybe$Nothing, e: true})))
				}),
			$author$project$Ports$unblockTurn(
				A4(
					$author$project$Api$Encode$unblockTurn,
					serverUrl,
					form.fk,
					form.bq.df,
					$elm$core$Set$toList(form.bl))));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Ports$getPlayerControl = _Platform_outgoingPort('getPlayerControl', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSwitchToAIResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var _v1 = model.bk;
			if ((!_v1.$) && (_v1.a.$ === 19)) {
				var form = _v1.a.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Nothing,
							c5: $elm$core$Maybe$Just('Player switched to AI control')
						}),
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								$author$project$Ports$getPlayerControl(
								$elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'serverUrl',
											$elm$json$Json$Encode$string(serverUrl)),
											_Utils_Tuple2(
											'sessionId',
											$elm$json$Json$Encode$string(form.fk))
										]))),
								A2(
								$elm$core$Task$perform,
								function (_v2) {
									return $author$project$Update$Admin$HideToast;
								},
								$elm$core$Process$sleep(3000))
							])));
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			var _v3 = model.bk;
			if ((!_v3.$) && (_v3.a.$ === 19)) {
				var form = _v3.a.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$SwitchToAIDialog(
									_Utils_update(
										form,
										{
											dN: $elm$core$Maybe$Just(err),
											e: false
										})))
						}),
					$elm$core$Platform$Cmd$none);
			} else {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							dN: $elm$core$Maybe$Just(err)
						}),
					$elm$core$Platform$Cmd$none);
			}
		}
	});
var $author$project$Ports$switchPlayerToHuman = _Platform_outgoingPort('switchPlayerToHuman', $elm$core$Basics$identity);
var $author$project$Update$Admin$handleSwitchToHuman = F3(
	function (model, sessionId, playerOrder) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$switchPlayerToHuman(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId)),
								_Utils_Tuple2(
								'playerOrder',
								$elm$json$Json$Encode$int(playerOrder))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleSwitchToHumanResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var _v1 = model.cE;
			if (!_v1.$) {
				var sessionId = _v1.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							c5: $elm$core$Maybe$Just('Player switched to human control')
						}),
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								$author$project$Ports$getPlayerControl(
								$elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'serverUrl',
											$elm$json$Json$Encode$string(serverUrl)),
											_Utils_Tuple2(
											'sessionId',
											$elm$json$Json$Encode$string(sessionId))
										]))),
								A2(
								$elm$core$Task$perform,
								function (_v2) {
									return $author$project$Update$Admin$HideToast;
								},
								$elm$core$Process$sleep(3000))
							])));
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$PendingPane = 1;
var $author$project$Update$Admin$handleSwitchUsersListPane = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 14)) {
		var state = _v0.a.a;
		var newPane = function () {
			var _v3 = state.aY;
			if (!_v3) {
				return 1;
			} else {
				return 0;
			}
		}();
		var cmd = function () {
			var _v1 = _Utils_Tuple2(newPane, model.aP);
			if ((_v1.a === 1) && (!_v1.b.$)) {
				var _v2 = _v1.a;
				var serverUrl = _v1.b.a;
				return $author$project$Ports$getPendingRegistrations(serverUrl);
			} else {
				return $elm$core$Platform$Cmd$none;
			}
		}();
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$UsersListDialog(
							_Utils_update(
								state,
								{aY: newPane})))
				}),
			cmd);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $elm$core$Dict$member = F2(
	function (key, dict) {
		var _v0 = A2($elm$core$Dict$get, key, dict);
		if (!_v0.$) {
			return true;
		} else {
			return false;
		}
	});
var $elm$core$Set$member = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$member, key, dict);
	});
var $elm$core$Set$remove = F2(
	function (key, _v0) {
		var dict = _v0;
		return A2($elm$core$Dict$remove, key, dict);
	});
var $author$project$Update$Admin$handleToggleDiscardOrders = F2(
	function (model, playerOrder) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 21)) {
			var form = _v0.a.a;
			var discardOrders = A2($elm$core$Set$member, playerOrder, form.bl) ? A2($elm$core$Set$remove, playerOrder, form.bl) : A2($elm$core$Set$insert, playerOrder, form.bl);
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UnblockTurnDialog(
								_Utils_update(
									form,
									{bl: discardOrders})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $elm$core$Basics$not = _Basics_not;
var $author$project$Update$Admin$handleToggleUserMenu = function (model) {
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{cV: !model.cV}),
		$elm$core$Platform$Cmd$none);
};
var $elm$core$Dict$isEmpty = function (dict) {
	if (dict.$ === -2) {
		return true;
	} else {
		return false;
	}
};
var $elm$core$Set$isEmpty = function (_v0) {
	var dict = _v0;
	return $elm$core$Dict$isEmpty(dict);
};
var $author$project$Update$Admin$handleUnblockTurnResult = F3(
	function (model, serverUrl, result) {
		var _v0 = _Utils_Tuple2(result, model.bk);
		if (!_v0.a.$) {
			if ((!_v0.b.$) && (_v0.b.a.$ === 21)) {
				var form = _v0.b.a.a;
				var unblocked = A4($author$project$Update$Helpers$setTurnFailure, serverUrl, form.fk, $elm$core$Maybe$Nothing, model);
				var message = $elm$core$Set$isEmpty(form.bl) ? 'The server is trying again' : 'Orders discarded, new ones can be submitted';
				return _Utils_Tuple2(
					_Utils_update(
						unblocked,
						{
							bk: $elm$core$Maybe$Nothing,
							c5: $elm$core$Maybe$Just(message)
						}),
					A2(
						$elm$core$Task$perform,
						function (_v1) {
							return $author$project$Update$Admin$HideToast;
						},
						$elm$core$Process$sleep(3000)));
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			if ((!_v0.b.$) && (_v0.b.a.$ === 21)) {
				var err = _v0.a.a;
				var form = _v0.b.a.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UnblockTurnDialog(
									_Utils_update(
										form,
										{
											dN: $elm$core$Maybe$Just(err),
											e: false
										})))
						}),
					$elm$core$Platform$Cmd$none);
			} else {
				var err = _v0.a.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							dN: $elm$core$Maybe$Just(err)
						}),
					$elm$core$Platform$Cmd$none);
			}
		}
	});
var $author$project$Update$Admin$handleUpdateCreateUserEmail = F2(
	function (model, email) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 15)) {
			var form = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$CreateUserDialog(
								_Utils_update(
									form,
									{dK: email})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleUpdateCreateUserNickname = F2(
	function (model, nickname) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 15)) {
			var form = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$CreateUserDialog(
								_Utils_update(
									form,
									{b$: nickname})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$handleUpdateUsersListFilter = F2(
	function (model, query) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{bt: query})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$ViewingMessage = F3(
	function (a, b, c) {
		return {$: 1, a: a, b: b, c: c};
	});
var $author$project$Update$Admin$handleViewRegistrationMessage = F4(
	function (model, userId, nickname, message) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 14)) {
			var state = _v0.a.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$UsersListDialog(
								_Utils_update(
									state,
									{
										cc: A3($author$project$Model$ViewingMessage, userId, nickname, message)
									})))
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Admin$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sessionId = msg.a;
				return A2($author$project$Update$Admin$handleOpenAddBotDialog, model, sessionId);
			case 1:
				var race = msg.a;
				return A2($author$project$Update$Admin$handleSelectBotRace, model, race);
			case 2:
				var level = msg.a;
				return A2($author$project$Update$Admin$handleSelectBotLevel, model, level);
			case 3:
				return $author$project$Update$Admin$handleSubmitAddBot(model);
			case 4:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleAddBotResult, model, serverUrl, result);
			case 5:
				var sessionId = msg.a;
				var playerRaceId = msg.b;
				return A3($author$project$Update$Admin$handleRemoveBotPlayer, model, sessionId, playerRaceId);
			case 6:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleRemoveBotResult, model, serverUrl, result);
			case 7:
				return $author$project$Update$Admin$handleOpenUsersListDialog(model);
			case 8:
				var query = msg.a;
				return A2($author$project$Update$Admin$handleUpdateUsersListFilter, model, query);
			case 9:
				return $author$project$Update$Admin$handleOpenCreateUserDialog(model);
			case 10:
				var nickname = msg.a;
				return A2($author$project$Update$Admin$handleUpdateCreateUserNickname, model, nickname);
			case 11:
				var email = msg.a;
				return A2($author$project$Update$Admin$handleUpdateCreateUserEmail, model, email);
			case 12:
				return $author$project$Update$Admin$handleSubmitCreateUser(model);
			case 13:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleCreateUserResult, model, serverUrl, result);
			case 14:
				var userId = msg.a;
				var nickname = msg.b;
				return A3($author$project$Update$Admin$handleConfirmDeleteUser, model, userId, nickname);
			case 15:
				return $author$project$Update$Admin$handleCancelDeleteUser(model);
			case 16:
				var userId = msg.a;
				return A2($author$project$Update$Admin$handleSubmitDeleteUser, model, userId);
			case 17:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleDeleteUserResult, model, serverUrl, result);
			case 18:
				var userId = msg.a;
				return A2($author$project$Update$Admin$handleConfirmResetApikey, model, userId);
			case 19:
				return $author$project$Update$Admin$handleCancelResetApikey(model);
			case 20:
				var userId = msg.a;
				return A2($author$project$Update$Admin$handleSubmitResetApikey, model, userId);
			case 21:
				var result = msg.a;
				return A2($author$project$Update$Admin$handleResetApikeyResult, model, result);
			case 22:
				return $author$project$Update$Admin$handleSwitchUsersListPane(model);
			case 23:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleGotPendingRegistrations, model, serverUrl, result);
			case 24:
				var userId = msg.a;
				var nickname = msg.b;
				var message = msg.c;
				return A4($author$project$Update$Admin$handleViewRegistrationMessage, model, userId, nickname, message);
			case 25:
				return $author$project$Update$Admin$handleCloseRegistrationMessage(model);
			case 26:
				var userId = msg.a;
				var nickname = msg.b;
				return A3($author$project$Update$Admin$handleConfirmApproveRegistration, model, userId, nickname);
			case 27:
				return $author$project$Update$Admin$handleCancelApproveRegistration(model);
			case 28:
				var userId = msg.a;
				return A2($author$project$Update$Admin$handleSubmitApproveRegistration, model, userId);
			case 29:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleApproveRegistrationResult, model, serverUrl, result);
			case 30:
				var userId = msg.a;
				var nickname = msg.b;
				return A3($author$project$Update$Admin$handleConfirmRejectRegistration, model, userId, nickname);
			case 31:
				return $author$project$Update$Admin$handleCancelRejectRegistration(model);
			case 32:
				var userId = msg.a;
				return A2($author$project$Update$Admin$handleSubmitRejectRegistration, model, userId);
			case 33:
				var result = msg.b;
				return A2($author$project$Update$Admin$handleRejectRegistrationResult, model, result);
			case 34:
				return $author$project$Update$Admin$handleOpenChangeApikeyDialog(model);
			case 35:
				return $author$project$Update$Admin$handleCancelChangeApikey(model);
			case 36:
				return $author$project$Update$Admin$handleSubmitChangeApikey(model);
			case 37:
				var result = msg.a;
				return A2($author$project$Update$Admin$handleChangeApikeyResult, model, result);
			case 38:
				return $author$project$Update$Admin$handleToggleUserMenu(model);
			case 39:
				return $author$project$Update$Admin$handleHideUserMenu(model);
			case 40:
				var serverUrl = msg.a;
				return A2($author$project$Update$Admin$handleCopyApiKey, model, serverUrl);
			case 41:
				var result = msg.b;
				return A2($author$project$Update$Admin$handleGotApiKey, model, result);
			case 42:
				var text = msg.a;
				return A2($author$project$Update$Admin$handleCopyToClipboard, model, text);
			case 43:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{c5: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
			case 44:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				return A3($author$project$Update$Admin$handleOpenStarsBrowser, model, serverUrl, sessionId);
			case 45:
				var sessionId = msg.a;
				var playerOrder = msg.b;
				var nickname = msg.c;
				return A4($author$project$Update$Admin$handleOpenSwitchToAIDialog, model, sessionId, playerOrder, nickname);
			case 46:
				var aiType = msg.a;
				return A2($author$project$Update$Admin$handleSelectAIType, model, aiType);
			case 47:
				return $author$project$Update$Admin$handleSubmitSwitchToAI(model);
			case 48:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleSwitchToAIResult, model, serverUrl, result);
			case 49:
				var sessionId = msg.a;
				var playerOrder = msg.b;
				return A3($author$project$Update$Admin$handleSwitchToHuman, model, sessionId, playerOrder);
			case 50:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleSwitchToHumanResult, model, serverUrl, result);
			case 51:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var result = msg.c;
				return A4($author$project$Update$Admin$handleGotPlayerControl, model, serverUrl, sessionId, result);
			case 52:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var result = msg.c;
				return A4($author$project$Update$Admin$handleGotTurnFailure, model, serverUrl, sessionId, result);
			case 53:
				var sessionId = msg.a;
				var failure = msg.b;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UnblockTurnDialog(
									A2($author$project$Model$emptyUnblockTurnForm, sessionId, failure)))
						}),
					$elm$core$Platform$Cmd$none);
			case 54:
				var playerOrder = msg.a;
				return A2($author$project$Update$Admin$handleToggleDiscardOrders, model, playerOrder);
			case 55:
				return $author$project$Update$Admin$handleSubmitUnblockTurn(model);
			default:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Admin$handleUnblockTurnResult, model, serverUrl, result);
		}
	});
var $author$project$Model$ConnectDialog = F2(
	function (a, b) {
		return {$: 3, a: a, b: b};
	});
var $author$project$Model$Connected = function (a) {
	return {$: 2, a: a};
};
var $author$project$Model$Connecting = {$: 1};
var $author$project$Model$ConnectionError = function (a) {
	return {$: 3, a: a};
};
var $author$project$Model$RegisterDialog = F2(
	function (a, b) {
		return {$: 4, a: a, b: b};
	});
var $author$project$Api$Encode$connect = F3(
	function (serverUrl, username, password) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'username',
					$elm$json$Json$Encode$string(username)),
					_Utils_Tuple2(
					'password',
					$elm$json$Json$Encode$string(password))
				]));
	});
var $author$project$Ports$connect = _Platform_outgoingPort('connect', $elm$core$Basics$identity);
var $author$project$Ports$disconnect = _Platform_outgoingPort('disconnect', $elm$json$Json$Encode$string);
var $author$project$Model$emptyConnectForm = {dN: $elm$core$Maybe$Nothing, eP: '', e: false, aX: ''};
var $author$project$Model$emptyRegisterForm = {dK: '', dN: $elm$core$Maybe$Nothing, bU: '', b$: '', cb: false, e: false, c$: false};
var $author$project$Ports$getInvitations = _Platform_outgoingPort('getInvitations', $elm$json$Json$Encode$string);
var $author$project$Ports$getSentInvitations = _Platform_outgoingPort('getSentInvitations', $elm$json$Json$Encode$string);
var $author$project$Model$getServerByUrl = F2(
	function (url, servers) {
		return $elm$core$List$head(
			A2(
				$elm$core$List$filter,
				function (s) {
					return _Utils_eq(s.fM, url);
				},
				servers));
	});
var $author$project$Api$Encode$register = F4(
	function (serverUrl, nickname, email, message) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'nickname',
					$elm$json$Json$Encode$string(nickname)),
					_Utils_Tuple2(
					'email',
					$elm$json$Json$Encode$string(email)),
					_Utils_Tuple2(
					'message',
					$elm$json$Json$Encode$string(message))
				]));
	});
var $author$project$Ports$register = _Platform_outgoingPort('register', $elm$core$Basics$identity);
var $author$project$Update$Helpers$setConnectionState = F3(
	function (serverUrl, state, model) {
		return _Utils_update(
			model,
			{
				aQ: A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						return _Utils_update(
							sd,
							{an: state});
					},
					model.aQ)
			});
	});
var $author$project$Update$Helpers$updateConnectForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 3)) {
			var _v1 = _v0.a;
			var url = _v1.a;
			var form = _v1.b;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						A2(
							$author$project$Model$ConnectDialog,
							url,
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Model$AddServerDialog = function (a) {
	return {$: 0, a: a};
};
var $author$project$Model$CreateSessionDialog = function (a) {
	return {$: 5, a: a};
};
var $author$project$Model$EditServerDialog = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Model$InviteUserDialog = function (a) {
	return {$: 6, a: a};
};
var $author$project$Model$RulesDialog = function (a) {
	return {$: 11, a: a};
};
var $author$project$Model$SetupRaceDialog = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Helpers$updateDialogError = F2(
	function (model, err) {
		var _v0 = model.bk;
		_v0$8:
		while (true) {
			if (!_v0.$) {
				switch (_v0.a.$) {
					case 0:
						var form = _v0.a.a;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									$author$project$Model$AddServerDialog(
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 1:
						var _v1 = _v0.a;
						var url = _v1.a;
						var form = _v1.b;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									A2(
										$author$project$Model$EditServerDialog,
										url,
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 3:
						var _v2 = _v0.a;
						var url = _v2.a;
						var form = _v2.b;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									A2(
										$author$project$Model$ConnectDialog,
										url,
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 4:
						var _v3 = _v0.a;
						var url = _v3.a;
						var form = _v3.b;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									A2(
										$author$project$Model$RegisterDialog,
										url,
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 5:
						var form = _v0.a.a;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									$author$project$Model$CreateSessionDialog(
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 6:
						var form = _v0.a.a;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									$author$project$Model$InviteUserDialog(
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 9:
						var form = _v0.a.a;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									$author$project$Model$SetupRaceDialog(
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					case 11:
						var form = _v0.a.a;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									$author$project$Model$RulesDialog(
										_Utils_update(
											form,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											})))
							});
					default:
						break _v0$8;
				}
			} else {
				break _v0$8;
			}
		}
		return model;
	});
var $author$project$Update$Helpers$updateRegisterForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 4)) {
			var _v1 = _v0.a;
			var url = _v1.a;
			var form = _v1.b;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						A2(
							$author$project$Model$RegisterDialog,
							url,
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$Auth$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 2:
				var username = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateConnectForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{aX: username});
						}),
					$elm$core$Platform$Cmd$none);
			case 3:
				var password = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateConnectForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{eP: password});
						}),
					$elm$core$Platform$Cmd$none);
			case 4:
				var nickname = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateRegisterForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{b$: nickname});
						}),
					$elm$core$Platform$Cmd$none);
			case 5:
				var email = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateRegisterForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{dK: email});
						}),
					$elm$core$Platform$Cmd$none);
			case 6:
				var message = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateRegisterForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{bU: message});
						}),
					$elm$core$Platform$Cmd$none);
			case 0:
				var _v1 = model.bk;
				if ((!_v1.$) && (_v1.a.$ === 3)) {
					var _v2 = _v1.a;
					var serverUrl = _v2.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									A2($author$project$Model$RegisterDialog, serverUrl, $author$project$Model$emptyRegisterForm))
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 1:
				var _v3 = model.bk;
				if ((!_v3.$) && (_v3.a.$ === 4)) {
					var _v4 = _v3.a;
					var serverUrl = _v4.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									A2($author$project$Model$ConnectDialog, serverUrl, $author$project$Model$emptyConnectForm))
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 7:
				var serverUrl = msg.a;
				var _v5 = model.bk;
				if ((!_v5.$) && (_v5.a.$ === 3)) {
					var _v6 = _v5.a;
					var form = _v6.b;
					return ($elm$core$String$isEmpty(form.aX) || $elm$core$String$isEmpty(form.eP)) ? _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, 'Username and password are required'),
						$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateConnectForm,
							A3($author$project$Update$Helpers$setConnectionState, serverUrl, $author$project$Model$Connecting, model),
							function (f) {
								return _Utils_update(
									f,
									{dN: $elm$core$Maybe$Nothing, e: true});
							}),
						$author$project$Ports$connect(
							A3($author$project$Api$Encode$connect, serverUrl, form.aX, form.eP)));
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 8:
				var serverUrl = msg.a;
				var _v7 = model.bk;
				if ((!_v7.$) && (_v7.a.$ === 4)) {
					var _v8 = _v7.a;
					var form = _v8.b;
					return ($elm$core$String$isEmpty(form.b$) || $elm$core$String$isEmpty(form.dK)) ? _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, 'Nickname and email are required'),
						$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateRegisterForm,
							model,
							function (f) {
								return _Utils_update(
									f,
									{dN: $elm$core$Maybe$Nothing, e: true});
							}),
						$author$project$Ports$register(
							A4($author$project$Api$Encode$register, serverUrl, form.b$, form.dK, form.bU)));
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 9:
				var serverUrl = msg.a;
				var result = msg.b;
				if (!result.$) {
					var info = result.a;
					var baseCmds = _List_fromArray(
						[
							$author$project$Ports$getSessions(serverUrl),
							$author$project$Ports$getInvitations(serverUrl),
							$author$project$Ports$getSentInvitations(serverUrl),
							$author$project$Ports$getUserProfiles(serverUrl)
						]);
					var allCmds = info.ei ? _Utils_ap(
						baseCmds,
						_List_fromArray(
							[
								$author$project$Ports$getPendingRegistrations(serverUrl)
							])) : baseCmds;
					return _Utils_Tuple2(
						A3(
							$author$project$Update$Helpers$setConnectionState,
							serverUrl,
							$author$project$Model$Connected(
								{ei: info.ei, fg: info.fg, fO: info.fO, aX: info.aX}),
							_Utils_update(
								model,
								{bk: $elm$core$Maybe$Nothing})),
						$elm$core$Platform$Cmd$batch(allCmds));
				} else {
					var err = result.a;
					var modelWithError = A3(
						$author$project$Update$Helpers$setConnectionState,
						serverUrl,
						$author$project$Model$ConnectionError(err),
						model);
					var _v10 = model.bk;
					if (!_v10.$) {
						if (_v10.a.$ === 3) {
							var _v11 = _v10.a;
							return _Utils_Tuple2(
								A2(
									$author$project$Update$Helpers$updateConnectForm,
									modelWithError,
									function (f) {
										return _Utils_update(
											f,
											{
												dN: $elm$core$Maybe$Just(err),
												e: false
											});
									}),
								$elm$core$Platform$Cmd$none);
						} else {
							return _Utils_Tuple2(modelWithError, $elm$core$Platform$Cmd$none);
						}
					} else {
						var form = function () {
							var _v12 = A2($author$project$Model$getServerByUrl, serverUrl, model.cJ);
							if (!_v12.$) {
								var server = _v12.a;
								return _Utils_update(
									$author$project$Model$emptyConnectForm,
									{
										dN: $elm$core$Maybe$Just(err),
										aX: A2($elm$core$Maybe$withDefault, '', server.dy)
									});
							} else {
								return _Utils_update(
									$author$project$Model$emptyConnectForm,
									{
										dN: $elm$core$Maybe$Just(err)
									});
							}
						}();
						return _Utils_Tuple2(
							_Utils_update(
								modelWithError,
								{
									bk: $elm$core$Maybe$Just(
										A2($author$project$Model$ConnectDialog, serverUrl, form))
								}),
							$elm$core$Platform$Cmd$none);
					}
				}
			case 10:
				var result = msg.b;
				if (!result.$) {
					var regResult = result.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateRegisterForm,
							model,
							function (f) {
								return _Utils_update(
									f,
									{cb: regResult.cb, e: false, c$: true});
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateRegisterForm,
							model,
							function (f) {
								return _Utils_update(
									f,
									{
										dN: $elm$core$Maybe$Just(err),
										e: false
									});
							}),
						$elm$core$Platform$Cmd$none);
				}
			case 11:
				var serverUrl = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bb: $elm$core$Maybe$Nothing, cV: false}),
					$author$project$Ports$disconnect(serverUrl));
			default:
				var serverUrl = msg.a;
				var result = msg.b;
				if (!result.$) {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								cE: $elm$core$Maybe$Nothing,
								aQ: A3(
									$author$project$Model$updateServerData,
									serverUrl,
									function (_v15) {
										return $author$project$Model$emptyServerData;
									},
									model.aQ),
								cK: $elm$core$Maybe$Nothing,
								cV: false
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								dN: $elm$core$Maybe$Just(err)
							}),
						$elm$core$Platform$Cmd$none);
				}
		}
	});
var $author$project$Ports$clearSelection = _Platform_outgoingPort(
	'clearSelection',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Api$Encode$getSession = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Model$getSessionById = F2(
	function (id, sessions) {
		return $elm$core$List$head(
			A2(
				$elm$core$List$filter,
				function (s) {
					return _Utils_eq(s.d9, id);
				},
				sessions));
	});
var $elm$core$List$drop = F2(
	function (n, list) {
		drop:
		while (true) {
			if (n <= 0) {
				return list;
			} else {
				if (!list.b) {
					return list;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs;
					n = $temp$n;
					list = $temp$list;
					continue drop;
				}
			}
		}
	});
var $elm$core$List$takeReverse = F3(
	function (n, list, kept) {
		takeReverse:
		while (true) {
			if (n <= 0) {
				return kept;
			} else {
				if (!list.b) {
					return kept;
				} else {
					var x = list.a;
					var xs = list.b;
					var $temp$n = n - 1,
						$temp$list = xs,
						$temp$kept = A2($elm$core$List$cons, x, kept);
					n = $temp$n;
					list = $temp$list;
					kept = $temp$kept;
					continue takeReverse;
				}
			}
		}
	});
var $elm$core$List$takeTailRec = F2(
	function (n, list) {
		return $elm$core$List$reverse(
			A3($elm$core$List$takeReverse, n, list, _List_Nil));
	});
var $elm$core$List$takeFast = F3(
	function (ctr, n, list) {
		if (n <= 0) {
			return _List_Nil;
		} else {
			var _v0 = _Utils_Tuple2(n, list);
			_v0$1:
			while (true) {
				_v0$5:
				while (true) {
					if (!_v0.b.b) {
						return list;
					} else {
						if (_v0.b.b.b) {
							switch (_v0.a) {
								case 1:
									break _v0$1;
								case 2:
									var _v2 = _v0.b;
									var x = _v2.a;
									var _v3 = _v2.b;
									var y = _v3.a;
									return _List_fromArray(
										[x, y]);
								case 3:
									if (_v0.b.b.b.b) {
										var _v4 = _v0.b;
										var x = _v4.a;
										var _v5 = _v4.b;
										var y = _v5.a;
										var _v6 = _v5.b;
										var z = _v6.a;
										return _List_fromArray(
											[x, y, z]);
									} else {
										break _v0$5;
									}
								default:
									if (_v0.b.b.b.b && _v0.b.b.b.b.b) {
										var _v7 = _v0.b;
										var x = _v7.a;
										var _v8 = _v7.b;
										var y = _v8.a;
										var _v9 = _v8.b;
										var z = _v9.a;
										var _v10 = _v9.b;
										var w = _v10.a;
										var tl = _v10.b;
										return (ctr > 1000) ? A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A2($elm$core$List$takeTailRec, n - 4, tl))))) : A2(
											$elm$core$List$cons,
											x,
											A2(
												$elm$core$List$cons,
												y,
												A2(
													$elm$core$List$cons,
													z,
													A2(
														$elm$core$List$cons,
														w,
														A3($elm$core$List$takeFast, ctr + 1, n - 4, tl)))));
									} else {
										break _v0$5;
									}
							}
						} else {
							if (_v0.a === 1) {
								break _v0$1;
							} else {
								break _v0$5;
							}
						}
					}
				}
				return list;
			}
			var _v1 = _v0.b;
			var x = _v1.a;
			return _List_fromArray(
				[x]);
		}
	});
var $elm$core$List$take = F2(
	function (n, list) {
		return A3($elm$core$List$takeFast, 0, n, list);
	});
var $author$project$Update$Helpers$insertAt = F3(
	function (index, item, list) {
		return _Utils_ap(
			A2($elm$core$List$take, index, list),
			_Utils_ap(
				_List_fromArray(
					[item]),
				A2($elm$core$List$drop, index, list)));
	});
var $elm$core$Tuple$second = function (_v0) {
	var y = _v0.b;
	return y;
};
var $author$project$Update$Helpers$moveItem = F3(
	function (fromIndex, toIndex, list) {
		var item = $elm$core$List$head(
			A2($elm$core$List$drop, fromIndex, list));
		if (!item.$) {
			var movedItem = item.a;
			return A3(
				$author$project$Update$Helpers$insertAt,
				toIndex,
				movedItem,
				A2(
					$elm$core$List$map,
					$elm$core$Tuple$second,
					A2(
						$elm$core$List$filter,
						function (_v1) {
							var i = _v1.a;
							return !_Utils_eq(i, fromIndex);
						},
						A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, list))));
		} else {
			return list;
		}
	});
var $author$project$Ports$reorderPlayers = _Platform_outgoingPort('reorderPlayers', $elm$core$Basics$identity);
var $author$project$Ports$reorderServers = _Platform_outgoingPort('reorderServers', $elm$core$Basics$identity);
var $author$project$Update$DragDrop$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var playerId = msg.a;
				var playerName = msg.b;
				var mouseX = msg.c;
				var mouseY = msg.d;
				var _v1 = model.cK;
				if (!_v1.$) {
					var detail = _v1.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								cK: $elm$core$Maybe$Just(
									_Utils_update(
										detail,
										{
											dE: $elm$core$Maybe$Just(
												{dC: $elm$core$Maybe$Nothing, dF: playerId, dG: playerName, ex: mouseX, bX: mouseY})
										}))
							}),
						$author$project$Ports$clearSelection(0));
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 1:
				var mouseX = msg.a;
				var mouseY = msg.b;
				var _v2 = model.cK;
				if (!_v2.$) {
					var detail = _v2.a;
					var _v3 = detail.dE;
					if (!_v3.$) {
						var dragState = _v3.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									cK: $elm$core$Maybe$Just(
										_Utils_update(
											detail,
											{
												dE: $elm$core$Maybe$Just(
													_Utils_update(
														dragState,
														{ex: mouseX, bX: mouseY}))
											}))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 2:
				var playerId = msg.a;
				var _v4 = model.cK;
				if (!_v4.$) {
					var detail = _v4.a;
					var _v5 = detail.dE;
					if (!_v5.$) {
						var dragState = _v5.a;
						return (!_Utils_eq(dragState.dF, playerId)) ? _Utils_Tuple2(
							_Utils_update(
								model,
								{
									cK: $elm$core$Maybe$Just(
										_Utils_update(
											detail,
											{
												dE: $elm$core$Maybe$Just(
													_Utils_update(
														dragState,
														{
															dC: $elm$core$Maybe$Just(playerId)
														}))
											}))
								}),
							$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 3:
				var _v6 = model.cK;
				if (!_v6.$) {
					var detail = _v6.a;
					var _v7 = detail.dE;
					if (!_v7.$) {
						var dragState = _v7.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									cK: $elm$core$Maybe$Just(
										_Utils_update(
											detail,
											{
												dE: $elm$core$Maybe$Just(
													_Utils_update(
														dragState,
														{dC: $elm$core$Maybe$Nothing}))
											}))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 4:
				var _v8 = _Utils_Tuple2(model.aP, model.cK);
				if ((!_v8.a.$) && (!_v8.b.$)) {
					var serverUrl = _v8.a.a;
					var detail = _v8.b.a;
					var _v9 = detail.dE;
					if (!_v9.$) {
						var dragState = _v9.a;
						var _v10 = dragState.dC;
						if (!_v10.$) {
							var targetPlayerId = _v10.a;
							var currentData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
							var maybeSession = A2($author$project$Model$getSessionById, detail.fk, currentData.cU);
							if (!maybeSession.$) {
								var session = maybeSession.a;
								var targetIndex = A2(
									$elm$core$Maybe$map,
									$elm$core$Tuple$first,
									$elm$core$List$head(
										A2(
											$elm$core$List$filter,
											function (_v14) {
												var p = _v14.b;
												return _Utils_eq(p.fP, targetPlayerId);
											},
											A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, session.eT))));
								var draggedIndex = A2(
									$elm$core$Maybe$map,
									$elm$core$Tuple$first,
									$elm$core$List$head(
										A2(
											$elm$core$List$filter,
											function (_v13) {
												var p = _v13.b;
												return _Utils_eq(p.fP, dragState.dF);
											},
											A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, session.eT))));
								var _v12 = _Utils_Tuple2(draggedIndex, targetIndex);
								if ((!_v12.a.$) && (!_v12.b.$)) {
									var fromIdx = _v12.a.a;
									var toIdx = _v12.b.a;
									if (!_Utils_eq(fromIdx, toIdx)) {
										var reorderedPlayers = A3($author$project$Update$Helpers$moveItem, fromIdx, toIdx, session.eT);
										var playerOrders = A2(
											$elm$core$List$indexedMap,
											F2(
												function (idx, p) {
													return $elm$json$Json$Encode$object(
														_List_fromArray(
															[
																_Utils_Tuple2(
																'userProfileId',
																$elm$json$Json$Encode$string(p.fP)),
																_Utils_Tuple2(
																'playerOrder',
																$elm$json$Json$Encode$int(idx))
															]));
												}),
											reorderedPlayers);
										return _Utils_Tuple2(
											_Utils_update(
												model,
												{
													cK: $elm$core$Maybe$Just(
														_Utils_update(
															detail,
															{dE: $elm$core$Maybe$Nothing}))
												}),
											$author$project$Ports$reorderPlayers(
												$elm$json$Json$Encode$object(
													_List_fromArray(
														[
															_Utils_Tuple2(
															'serverUrl',
															$elm$json$Json$Encode$string(serverUrl)),
															_Utils_Tuple2(
															'sessionId',
															$elm$json$Json$Encode$string(detail.fk)),
															_Utils_Tuple2(
															'playerOrders',
															A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, playerOrders))
														]))));
									} else {
										return _Utils_Tuple2(
											_Utils_update(
												model,
												{
													cK: $elm$core$Maybe$Just(
														_Utils_update(
															detail,
															{dE: $elm$core$Maybe$Nothing}))
												}),
											$elm$core$Platform$Cmd$none);
									}
								} else {
									return _Utils_Tuple2(
										_Utils_update(
											model,
											{
												cK: $elm$core$Maybe$Just(
													_Utils_update(
														detail,
														{dE: $elm$core$Maybe$Nothing}))
											}),
										$elm$core$Platform$Cmd$none);
								}
							} else {
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{
											cK: $elm$core$Maybe$Just(
												_Utils_update(
													detail,
													{dE: $elm$core$Maybe$Nothing}))
										}),
									$elm$core$Platform$Cmd$none);
							}
						} else {
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										cK: $elm$core$Maybe$Just(
											_Utils_update(
												detail,
												{dE: $elm$core$Maybe$Nothing}))
									}),
								$elm$core$Platform$Cmd$none);
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 5:
				var serverUrl = msg.a;
				var result = msg.b;
				if (!result.$) {
					var _v16 = model.cK;
					if (!_v16.$) {
						var detail = _v16.a;
						return _Utils_Tuple2(
							model,
							$author$project$Ports$getSession(
								A2($author$project$Api$Encode$getSession, serverUrl, detail.fk)));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								dN: $elm$core$Maybe$Just(err)
							}),
						$elm$core$Platform$Cmd$none);
				}
			case 6:
				var serverUrl = msg.a;
				var mouseY = msg.b;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							cI: $elm$core$Maybe$Just(
								{dD: $elm$core$Maybe$Nothing, dH: serverUrl, bX: mouseY})
						}),
					$author$project$Ports$clearSelection(0));
			case 7:
				var mouseY = msg.a;
				var _v17 = model.cI;
				if (!_v17.$) {
					var dragState = _v17.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								cI: $elm$core$Maybe$Just(
									_Utils_update(
										dragState,
										{bX: mouseY}))
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 8:
				var serverUrl = msg.a;
				var _v18 = model.cI;
				if (!_v18.$) {
					var dragState = _v18.a;
					return (!_Utils_eq(dragState.dH, serverUrl)) ? _Utils_Tuple2(
						_Utils_update(
							model,
							{
								cI: $elm$core$Maybe$Just(
									_Utils_update(
										dragState,
										{
											dD: $elm$core$Maybe$Just(serverUrl)
										}))
							}),
						$elm$core$Platform$Cmd$none) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 9:
				var _v19 = model.cI;
				if (!_v19.$) {
					var dragState = _v19.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								cI: $elm$core$Maybe$Just(
									_Utils_update(
										dragState,
										{dD: $elm$core$Maybe$Nothing}))
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 10:
				var _v20 = model.cI;
				if (!_v20.$) {
					var dragState = _v20.a;
					var _v21 = dragState.dD;
					if (!_v21.$) {
						var targetUrl = _v21.a;
						var targetIndex = A2(
							$elm$core$Maybe$map,
							$elm$core$Tuple$first,
							$elm$core$List$head(
								A2(
									$elm$core$List$filter,
									function (_v24) {
										var s = _v24.b;
										return _Utils_eq(s.fM, targetUrl);
									},
									A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, model.cJ))));
						var draggedIndex = A2(
							$elm$core$Maybe$map,
							$elm$core$Tuple$first,
							$elm$core$List$head(
								A2(
									$elm$core$List$filter,
									function (_v23) {
										var s = _v23.b;
										return _Utils_eq(s.fM, dragState.dH);
									},
									A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, model.cJ))));
						var _v22 = _Utils_Tuple2(draggedIndex, targetIndex);
						if ((!_v22.a.$) && (!_v22.b.$)) {
							var fromIdx = _v22.a.a;
							var toIdx = _v22.b.a;
							if (!_Utils_eq(fromIdx, toIdx)) {
								var reorderedServers = A3($author$project$Update$Helpers$moveItem, fromIdx, toIdx, model.cJ);
								var serverOrders = A2(
									$elm$core$List$indexedMap,
									F2(
										function (idx, s) {
											return $elm$json$Json$Encode$object(
												_List_fromArray(
													[
														_Utils_Tuple2(
														'url',
														$elm$json$Json$Encode$string(s.fM)),
														_Utils_Tuple2(
														'order',
														$elm$json$Json$Encode$int(idx))
													]));
										}),
									reorderedServers);
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{cI: $elm$core$Maybe$Nothing, cJ: reorderedServers}),
									$author$project$Ports$reorderServers(
										$elm$json$Json$Encode$object(
											_List_fromArray(
												[
													_Utils_Tuple2(
													'serverOrders',
													A2($elm$json$Json$Encode$list, $elm$core$Basics$identity, serverOrders))
												]))));
							} else {
								return _Utils_Tuple2(
									_Utils_update(
										model,
										{cI: $elm$core$Maybe$Nothing}),
									$elm$core$Platform$Cmd$none);
							}
						} else {
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{cI: $elm$core$Maybe$Nothing}),
								$elm$core$Platform$Cmd$none);
						}
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{cI: $elm$core$Maybe$Nothing}),
							$elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			default:
				var result = msg.a;
				if (!result.$) {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								dN: $elm$core$Maybe$Just(err)
							}),
						$author$project$Ports$getServers(0));
				}
		}
	});
var $author$project$Model$GIFFormat = 1;
var $author$project$Model$MapViewerDialog = function (a) {
	return {$: 17, a: a};
};
var $author$project$Model$SVGFormat = 0;
var $elm$core$Maybe$andThen = F2(
	function (callback, maybeValue) {
		if (!maybeValue.$) {
			var value = maybeValue.a;
			return callback(value);
		} else {
			return $elm$core$Maybe$Nothing;
		}
	});
var $elm$core$Basics$clamp = F3(
	function (low, high, number) {
		return (_Utils_cmp(number, low) < 0) ? low : ((_Utils_cmp(number, high) > 0) ? high : number);
	});
var $author$project$Update$Helpers$updateMapViewerForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 17)) {
			var form = _v0.a.a;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$MapViewerDialog(
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$Helpers$clearMapContent = function (model) {
	return A2(
		$author$project$Update$Helpers$updateMapViewerForm,
		model,
		function (form) {
			return _Utils_update(
				form,
				{dN: $elm$core$Maybe$Nothing, bv: $elm$core$Maybe$Nothing, bw: $elm$core$Maybe$Nothing});
		});
};
var $author$project$Model$defaultMapOptions = {dZ: 500, d4: 768, b9: 0, fm: 4, fn: true, fp: true, fq: true, fr: false, fs: true, ft: true, f8: 1024};
var $author$project$Model$emptyMapViewerForm = F4(
	function (sessionId, year, raceName, playerNumber) {
		return {dN: $elm$core$Maybe$Nothing, bv: $elm$core$Maybe$Nothing, bw: $elm$core$Maybe$Nothing, bx: false, by: false, b4: $author$project$Model$defaultMapOptions, aw: playerNumber, ax: raceName, cx: false, fk: sessionId, df: year};
	});
var $elm$json$Json$Encode$bool = _Json_wrap;
var $author$project$Api$Encode$encodeMapOptions = function (options) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'width',
				$elm$json$Json$Encode$int(options.f8)),
				_Utils_Tuple2(
				'height',
				$elm$json$Json$Encode$int(options.d4)),
				_Utils_Tuple2(
				'showNames',
				$elm$json$Json$Encode$bool(options.fr)),
				_Utils_Tuple2(
				'showFleets',
				$elm$json$Json$Encode$bool(options.fn)),
				_Utils_Tuple2(
				'showFleetPaths',
				$elm$json$Json$Encode$int(options.fm)),
				_Utils_Tuple2(
				'showMines',
				$elm$json$Json$Encode$bool(options.fq)),
				_Utils_Tuple2(
				'showWormholes',
				$elm$json$Json$Encode$bool(options.ft)),
				_Utils_Tuple2(
				'showLegend',
				$elm$json$Json$Encode$bool(options.fp)),
				_Utils_Tuple2(
				'showScannerCoverage',
				$elm$json$Json$Encode$bool(options.fs))
			]));
};
var $author$project$Api$Encode$generateAnimatedMap = F3(
	function (serverUrl, sessionId, options) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'options',
					$author$project$Api$Encode$encodeMapOptions(options)),
					_Utils_Tuple2(
					'delay',
					$elm$json$Json$Encode$int(options.dZ))
				]));
	});
var $author$project$Ports$generateAnimatedMap = _Platform_outgoingPort('generateAnimatedMap', $elm$core$Basics$identity);
var $author$project$Api$Encode$generateMap = F5(
	function (serverUrl, sessionId, year, options, turnFiles) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'year',
					$elm$json$Json$Encode$int(year)),
					_Utils_Tuple2(
					'options',
					$author$project$Api$Encode$encodeMapOptions(options)),
					_Utils_Tuple2(
					'universeB64',
					$elm$json$Json$Encode$string(turnFiles.fJ)),
					_Utils_Tuple2(
					'turnB64',
					$elm$json$Json$Encode$string(turnFiles.fH))
				]));
	});
var $author$project$Ports$generateMap = _Platform_outgoingPort('generateMap', $elm$core$Basics$identity);
var $author$project$Ports$requestFullscreen = _Platform_outgoingPort('requestFullscreen', $elm$json$Json$Encode$string);
var $author$project$Api$Encode$saveGif = F5(
	function (serverUrl, sessionId, raceName, playerNumber, gifContent) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'raceName',
					$elm$json$Json$Encode$string(raceName)),
					_Utils_Tuple2(
					'playerNumber',
					$elm$json$Json$Encode$int(playerNumber)),
					_Utils_Tuple2(
					'gifContent',
					$elm$json$Json$Encode$string(gifContent))
				]));
	});
var $author$project$Ports$saveGif = _Platform_outgoingPort('saveGif', $elm$core$Basics$identity);
var $author$project$Api$Encode$saveMap = F6(
	function (serverUrl, sessionId, year, raceName, playerNumber, svgContent) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'year',
					$elm$json$Json$Encode$int(year)),
					_Utils_Tuple2(
					'raceName',
					$elm$json$Json$Encode$string(raceName)),
					_Utils_Tuple2(
					'playerNumber',
					$elm$json$Json$Encode$int(playerNumber)),
					_Utils_Tuple2(
					'svgContent',
					$elm$json$Json$Encode$string(svgContent))
				]));
	});
var $author$project$Ports$saveMap = _Platform_outgoingPort('saveMap', $elm$core$Basics$identity);
var $author$project$Update$Helpers$updateMapOptions = F2(
	function (model, optionsUpdater) {
		return A2(
			$author$project$Update$Helpers$updateMapViewerForm,
			model,
			function (form) {
				return _Utils_update(
					form,
					{
						b4: optionsUpdater(form.b4)
					});
			});
	});
var $author$project$Update$MapViewer$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sessionId = msg.a;
				var year = msg.b;
				var raceName = msg.c;
				var playerNumber = msg.d;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$MapViewerDialog(
									A4($author$project$Model$emptyMapViewerForm, sessionId, year, raceName, playerNumber)))
						}),
					$elm$core$Platform$Cmd$none);
			case 1:
				var widthStr = msg.a;
				var _v1 = $elm$core$String$toInt(widthStr);
				if (!_v1.$) {
					var width = _v1.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateMapOptions,
							model,
							function (opts) {
								return _Utils_update(
									opts,
									{
										f8: A3($elm$core$Basics$clamp, 400, 4096, width)
									});
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 2:
				var heightStr = msg.a;
				var _v2 = $elm$core$String$toInt(heightStr);
				if (!_v2.$) {
					var height = _v2.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateMapOptions,
							model,
							function (opts) {
								return _Utils_update(
									opts,
									{
										d4: A3($elm$core$Basics$clamp, 300, 4096, height)
									});
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 3:
				var preset = msg.a;
				var _v3 = function () {
					switch (preset) {
						case '800x600':
							return _Utils_Tuple2(800, 600);
						case '1024x768':
							return _Utils_Tuple2(1024, 768);
						case '1920x1080':
							return _Utils_Tuple2(1920, 1080);
						case '2560x1440':
							return _Utils_Tuple2(2560, 1440);
						default:
							return _Utils_Tuple2(1024, 768);
					}
				}();
				var width = _v3.a;
				var height = _v3.b;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{d4: height, f8: width});
						}),
					$elm$core$Platform$Cmd$none);
			case 4:
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{fr: !opts.fr});
						}),
					$elm$core$Platform$Cmd$none);
			case 5:
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{fn: !opts.fn});
						}),
					$elm$core$Platform$Cmd$none);
			case 6:
				var yearsStr = msg.a;
				var _v5 = $elm$core$String$toInt(yearsStr);
				if (!_v5.$) {
					var years = _v5.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateMapOptions,
							model,
							function (opts) {
								return _Utils_update(
									opts,
									{
										fm: A3($elm$core$Basics$clamp, 0, 10, years)
									});
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 7:
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{fq: !opts.fq});
						}),
					$elm$core$Platform$Cmd$none);
			case 8:
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{ft: !opts.ft});
						}),
					$elm$core$Platform$Cmd$none);
			case 9:
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{fp: !opts.fp});
						}),
					$elm$core$Platform$Cmd$none);
			case 10:
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateMapOptions,
						model,
						function (opts) {
							return _Utils_update(
								opts,
								{fs: !opts.fs});
						}),
					$elm$core$Platform$Cmd$none);
			case 15:
				return _Utils_Tuple2(
					model,
					$author$project$Ports$requestFullscreen('map-viewer-frame'));
			case 16:
				var formatStr = msg.a;
				var format = (formatStr === 'gif') ? 1 : 0;
				return _Utils_Tuple2(
					$author$project$Update$Helpers$clearMapContent(
						A2(
							$author$project$Update$Helpers$updateMapOptions,
							model,
							function (opts) {
								return _Utils_update(
									opts,
									{b9: format});
							})),
					$elm$core$Platform$Cmd$none);
			case 17:
				var delayStr = msg.a;
				var _v6 = $elm$core$String$toInt(delayStr);
				if (!_v6.$) {
					var delay = _v6.a;
					return _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateMapOptions,
							model,
							function (opts) {
								return _Utils_update(
									opts,
									{
										dZ: A3($elm$core$Basics$clamp, 100, 2000, delay)
									});
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 11:
				var _v7 = model.bk;
				if ((!_v7.$) && (_v7.a.$ === 17)) {
					var form = _v7.a.a;
					var _v8 = model.aP;
					if (!_v8.$) {
						var serverUrl = _v8.a;
						var serverData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
						var maybeTurnFiles = A2(
							$elm$core$Maybe$andThen,
							$elm$core$Dict$get(form.df),
							A2($elm$core$Dict$get, form.fk, serverData.cT));
						if (!maybeTurnFiles.$) {
							var turnFiles = maybeTurnFiles.a;
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										bk: $elm$core$Maybe$Just(
											$author$project$Model$MapViewerDialog(
												_Utils_update(
													form,
													{dN: $elm$core$Maybe$Nothing, bx: true})))
									}),
								$author$project$Ports$generateMap(
									A5($author$project$Api$Encode$generateMap, serverUrl, form.fk, form.df, form.b4, turnFiles)));
						} else {
							return _Utils_Tuple2(
								_Utils_update(
									model,
									{
										bk: $elm$core$Maybe$Just(
											$author$project$Model$MapViewerDialog(
												_Utils_update(
													form,
													{
														dN: $elm$core$Maybe$Just('Turn files not available. Please open the Turn Files dialog first.')
													})))
									}),
								$elm$core$Platform$Cmd$none);
						}
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 12:
				var result = msg.a;
				var _v10 = model.bk;
				if ((!_v10.$) && (_v10.a.$ === 17)) {
					var form = _v10.a.a;
					if (!result.$) {
						var svg = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{
													bw: $elm$core$Maybe$Just(svg),
													bx: false
												})))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						var err = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{
													dN: $elm$core$Maybe$Just(err),
													bx: false
												})))
								}),
							$elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 13:
				var _v12 = model.bk;
				if ((!_v12.$) && (_v12.a.$ === 17)) {
					var form = _v12.a.a;
					var _v13 = _Utils_Tuple2(model.aP, form.bw);
					if ((!_v13.a.$) && (!_v13.b.$)) {
						var serverUrl = _v13.a.a;
						var svg = _v13.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{cx: true})))
								}),
							$author$project$Ports$saveMap(
								A6($author$project$Api$Encode$saveMap, serverUrl, form.fk, form.df, form.ax, form.aw, svg)));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 14:
				var result = msg.a;
				var _v14 = model.bk;
				if ((!_v14.$) && (_v14.a.$ === 17)) {
					var form = _v14.a.a;
					if (!result.$) {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{cx: false})))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						var err = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{
													dN: $elm$core$Maybe$Just(err),
													cx: false
												})))
								}),
							$elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 18:
				var _v16 = model.bk;
				if ((!_v16.$) && (_v16.a.$ === 17)) {
					var form = _v16.a.a;
					var _v17 = model.aP;
					if (!_v17.$) {
						var serverUrl = _v17.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{dN: $elm$core$Maybe$Nothing, bv: $elm$core$Maybe$Nothing, by: true})))
								}),
							$author$project$Ports$generateAnimatedMap(
								A3($author$project$Api$Encode$generateAnimatedMap, serverUrl, form.fk, form.b4)));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 19:
				var result = msg.a;
				var _v18 = model.bk;
				if ((!_v18.$) && (_v18.a.$ === 17)) {
					var form = _v18.a.a;
					if (!result.$) {
						var gifB64 = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{
													bv: $elm$core$Maybe$Just(gifB64),
													bw: $elm$core$Maybe$Nothing,
													by: false
												})))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						var err = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{
													dN: $elm$core$Maybe$Just(err),
													by: false
												})))
								}),
							$elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 20:
				var _v20 = model.bk;
				if ((!_v20.$) && (_v20.a.$ === 17)) {
					var form = _v20.a.a;
					var _v21 = _Utils_Tuple2(model.aP, form.bv);
					if ((!_v21.a.$) && (!_v21.b.$)) {
						var serverUrl = _v21.a.a;
						var gifB64 = _v21.b.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{cx: true})))
								}),
							$author$project$Ports$saveGif(
								A5($author$project$Api$Encode$saveGif, serverUrl, form.fk, form.ax, form.aw, gifB64)));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			default:
				var result = msg.a;
				var _v22 = model.bk;
				if ((!_v22.$) && (_v22.a.$ === 17)) {
					var form = _v22.a.a;
					if (!result.$) {
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{cx: false})))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						var err = result.a;
						return _Utils_Tuple2(
							_Utils_update(
								model,
								{
									bk: $elm$core$Maybe$Just(
										$author$project$Model$MapViewerDialog(
											_Utils_update(
												form,
												{
													dN: $elm$core$Maybe$Just(err),
													cx: false
												})))
								}),
							$elm$core$Platform$Cmd$none);
					}
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
		}
	});
var $author$project$Update$Notifications$HideToast = {$: 12};
var $author$project$Ports$autoConnect = _Platform_outgoingPort('autoConnect', $elm$json$Json$Encode$string);
var $author$project$Model$getConnectionState = F2(
	function (serverUrl, data) {
		return A2($author$project$Model$getServerData, serverUrl, data).an;
	});
var $author$project$Api$Encode$getFileAccesses = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$getFileAccesses = _Platform_outgoingPort('getFileAccesses', $elm$core$Basics$identity);
var $author$project$Api$Encode$getLatestTurn = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$getLatestTurn = _Platform_outgoingPort('getLatestTurn', $elm$core$Basics$identity);
var $author$project$Api$Encode$getOrdersStatus = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$getOrdersStatus = _Platform_outgoingPort('getOrdersStatus', $elm$core$Basics$identity);
var $author$project$Ports$getRaces = _Platform_outgoingPort('getRaces', $elm$json$Json$Encode$string);
var $author$project$Api$Encode$getRules = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$getRules = _Platform_outgoingPort('getRules', $elm$core$Basics$identity);
var $author$project$Api$Encode$getTurn = F4(
	function (serverUrl, sessionId, year, saveToGameDir) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'year',
					$elm$json$Json$Encode$int(year)),
					_Utils_Tuple2(
					'saveToGameDir',
					$elm$json$Json$Encode$bool(saveToGameDir))
				]));
	});
var $author$project$Ports$getTurn = _Platform_outgoingPort('getTurn', $elm$core$Basics$identity);
var $author$project$Api$Encode$getTurnFailure = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$getTurnFailure = _Platform_outgoingPort('getTurnFailure', $elm$core$Basics$identity);
var $author$project$Update$Helpers$removeSessionTurn = F4(
	function (serverUrl, sessionId, year, model) {
		return _Utils_update(
			model,
			{
				aQ: A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						var currentTurns = A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Dict$empty,
							A2($elm$core$Dict$get, sessionId, sd.cT));
						var newTurns = A2($elm$core$Dict$remove, year, currentTurns);
						return _Utils_update(
							sd,
							{
								cT: A3($elm$core$Dict$insert, sessionId, newTurns, sd.cT)
							});
					},
					model.aQ)
			});
	});
var $author$project$Update$Notifications$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var serverUrl = msg.a;
				var isConnected_ = msg.b;
				var currentState = A2($author$project$Model$getConnectionState, serverUrl, model.aQ);
				var newState = function () {
					if (isConnected_) {
						if (currentState.$ === 2) {
							var info = currentState.a;
							return $author$project$Model$Connected(info);
						} else {
							return $author$project$Model$Connecting;
						}
					} else {
						return $author$project$Model$Disconnected;
					}
				}();
				return _Utils_Tuple2(
					A3($author$project$Update$Helpers$setConnectionState, serverUrl, newState, model),
					$elm$core$Platform$Cmd$none);
			case 1:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var year = msg.c;
				var updateConflicts = function (data) {
					var sessionConflicts = A2(
						$elm$core$Set$insert,
						year,
						A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Set$empty,
							A2($elm$core$Dict$get, sessionId, data.b5)));
					return _Utils_update(
						data,
						{
							b5: A3($elm$core$Dict$insert, sessionId, sessionConflicts, data.b5)
						});
				};
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							aQ: A3($author$project$Model$updateServerData, serverUrl, updateConflicts, model.aQ)
						}),
					$elm$core$Platform$Cmd$none);
			case 3:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var action = msg.c;
				var isSelectedServer = _Utils_eq(
					model.aP,
					$elm$core$Maybe$Just(serverUrl));
				if (action === 'deleted') {
					var updatedServerData = A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{
									bS: _Utils_eq(
										sd.bS,
										$elm$core$Maybe$Just(sessionId)) ? $elm$core$Maybe$Nothing : sd.bS,
									cU: A2(
										$elm$core$List$filter,
										function (s) {
											return !_Utils_eq(s.d9, sessionId);
										},
										sd.cU)
								});
						},
						model.aQ);
					var closeDetail = isSelectedServer && function () {
						var _v3 = model.cK;
						if (!_v3.$) {
							var detail = _v3.a;
							return _Utils_eq(detail.fk, sessionId);
						} else {
							return false;
						}
					}();
					return _Utils_Tuple2(
						closeDetail ? _Utils_update(
							model,
							{aQ: updatedServerData, cK: $elm$core$Maybe$Nothing}) : _Utils_update(
							model,
							{aQ: updatedServerData}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(
						model,
						$author$project$Ports$getSession(
							A2($author$project$Api$Encode$getSession, serverUrl, sessionId)));
				}
			case 4:
				var serverUrl = msg.a;
				var invitationId = msg.b;
				var action = msg.c;
				if (action === 'deleted') {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								aQ: A3(
									$author$project$Model$updateServerData,
									serverUrl,
									function (sd) {
										return _Utils_update(
											sd,
											{
												bL: A2(
													$elm$core$List$filter,
													function (inv) {
														return !_Utils_eq(inv.d9, invitationId);
													},
													sd.bL),
												cH: A2(
													$elm$core$List$filter,
													function (inv) {
														return !_Utils_eq(inv.d9, invitationId);
													},
													sd.cH)
											});
									},
									model.aQ)
							}),
						$author$project$Ports$getSessions(serverUrl));
				} else {
					return _Utils_Tuple2(
						model,
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									$author$project$Ports$getInvitations(serverUrl),
									$author$project$Ports$getSentInvitations(serverUrl)
								])));
				}
			case 5:
				var serverUrl = msg.a;
				return _Utils_Tuple2(
					model,
					$author$project$Ports$getRaces(serverUrl));
			case 7:
				var serverUrl = msg.a;
				var isSelectedServer = _Utils_eq(
					model.aP,
					$elm$core$Maybe$Just(serverUrl));
				return _Utils_Tuple2(
					model,
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								$author$project$Ports$getSessions(serverUrl),
								function () {
								if (isSelectedServer) {
									var _v5 = model.cK;
									if (!_v5.$) {
										var detail = _v5.a;
										return $author$project$Ports$getSession(
											A2($author$project$Api$Encode$getSession, serverUrl, detail.fk));
									} else {
										return $elm$core$Platform$Cmd$none;
									}
								} else {
									return $elm$core$Platform$Cmd$none;
								}
							}()
							])));
			case 6:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var isSelectedServer = _Utils_eq(
					model.aP,
					$elm$core$Maybe$Just(serverUrl));
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							aQ: A3(
								$author$project$Model$updateServerData,
								serverUrl,
								function (sd) {
									return _Utils_update(
										sd,
										{
											cR: A2($elm$core$Dict$remove, sessionId, sd.cR)
										});
								},
								model.aQ)
						}),
					function () {
						if (isSelectedServer) {
							var _v6 = model.bk;
							if ((!_v6.$) && (_v6.a.$ === 11)) {
								var form = _v6.a.a;
								return _Utils_eq(form.fk, sessionId) ? $author$project$Ports$getRules(
									A2($author$project$Api$Encode$getRules, serverUrl, sessionId)) : $elm$core$Platform$Cmd$none;
							} else {
								return $elm$core$Platform$Cmd$none;
							}
						} else {
							return $elm$core$Platform$Cmd$none;
						}
					}());
			case 2:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var action = msg.c;
				var maybeYear = msg.d;
				var _v7 = _Utils_Tuple2(action, maybeYear);
				if (!_v7.b.$) {
					if (_v7.a === 'deleted') {
						var year = _v7.b.a;
						return _Utils_Tuple2(
							A4($author$project$Update$Helpers$removeSessionTurn, serverUrl, sessionId, year, model),
							$elm$core$Platform$Cmd$none);
					} else {
						var year = _v7.b.a;
						return _Utils_Tuple2(
							A4($author$project$Update$Helpers$setTurnFailure, serverUrl, sessionId, $elm$core$Maybe$Nothing, model),
							$elm$core$Platform$Cmd$batch(
								_List_fromArray(
									[
										$author$project$Ports$getTurn(
										A4($author$project$Api$Encode$getTurn, serverUrl, sessionId, year, true)),
										$author$project$Ports$getSession(
										A2($author$project$Api$Encode$getSession, serverUrl, sessionId)),
										$author$project$Ports$getOrdersStatus(
										A2($author$project$Api$Encode$getOrdersStatus, serverUrl, sessionId))
									])));
					}
				} else {
					if (_v7.a === 'ready') {
						var _v8 = _v7.b;
						return _Utils_Tuple2(
							A4($author$project$Update$Helpers$setTurnFailure, serverUrl, sessionId, $elm$core$Maybe$Nothing, model),
							$elm$core$Platform$Cmd$batch(
								_List_fromArray(
									[
										$author$project$Ports$getLatestTurn(
										A2($author$project$Api$Encode$getLatestTurn, serverUrl, sessionId)),
										$author$project$Ports$getSession(
										A2($author$project$Api$Encode$getSession, serverUrl, sessionId)),
										$author$project$Ports$getOrdersStatus(
										A2($author$project$Api$Encode$getOrdersStatus, serverUrl, sessionId))
									])));
					} else {
						return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
					}
				}
			case 8:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var action = msg.c;
				return (action === 'updated') ? _Utils_Tuple2(
					model,
					$author$project$Ports$getOrdersStatus(
						A2($author$project$Api$Encode$getOrdersStatus, serverUrl, sessionId))) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			case 9:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				return _Utils_Tuple2(
					model,
					$author$project$Ports$getFileAccesses(
						A2($author$project$Api$Encode$getFileAccesses, serverUrl, sessionId)));
			case 10:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var action = msg.c;
				return (action === 'deleted') ? _Utils_Tuple2(
					A4($author$project$Update$Helpers$setTurnFailure, serverUrl, sessionId, $elm$core$Maybe$Nothing, model),
					$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
					model,
					$author$project$Ports$getTurnFailure(
						A2($author$project$Api$Encode$getTurnFailure, serverUrl, sessionId)));
			case 11:
				var serverUrl = msg.a;
				var action = msg.c;
				var maybeUserProfileId = msg.d;
				var serverData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
				var currentUserId = function () {
					var _v12 = serverData.an;
					if (_v12.$ === 2) {
						var info = _v12.a;
						return $elm$core$Maybe$Just(info.fO);
					} else {
						return $elm$core$Maybe$Nothing;
					}
				}();
				var isCurrentUserApproved = (action === 'approved') && (_Utils_eq(maybeUserProfileId, currentUserId) && (!_Utils_eq(currentUserId, $elm$core$Maybe$Nothing)));
				var reconnectCmd = isCurrentUserApproved ? $elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[
							$author$project$Ports$disconnect(serverUrl),
							$author$project$Ports$autoConnect(serverUrl)
						])) : $elm$core$Platform$Cmd$none;
				var isCurrentUserRejected = (action === 'rejected') && (_Utils_eq(maybeUserProfileId, currentUserId) && (!_Utils_eq(currentUserId, $elm$core$Maybe$Nothing)));
				var _v9 = isCurrentUserApproved ? _Utils_Tuple2(
					_Utils_update(
						model,
						{
							c5: $elm$core$Maybe$Just('Your registration has been approved! Reconnecting...')
						}),
					A2(
						$elm$core$Task$perform,
						function (_v10) {
							return $author$project$Update$Notifications$HideToast;
						},
						$elm$core$Process$sleep(3000))) : (isCurrentUserRejected ? _Utils_Tuple2(
					_Utils_update(
						model,
						{
							c5: $elm$core$Maybe$Just('Your registration has been rejected.')
						}),
					A2(
						$elm$core$Task$perform,
						function (_v11) {
							return $author$project$Update$Notifications$HideToast;
						},
						$elm$core$Process$sleep(3000))) : _Utils_Tuple2(model, $elm$core$Platform$Cmd$none));
				var updatedModel = _v9.a;
				var toastCmd = _v9.b;
				return _Utils_Tuple2(
					updatedModel,
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								$author$project$Ports$getPendingRegistrations(serverUrl),
								reconnectCmd,
								toastCmd
							])));
			default:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{c5: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$EditMode = {$: 0};
var $author$project$Model$RaceBuilderDialog = function (a) {
	return {$: 10, a: a};
};
var $author$project$Update$Helpers$updateRaceBuilderForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 10)) {
			var form = _v0.a.a;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$RaceBuilderDialog(
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$RaceBuilder$handleCreateRaceFromExisting = function (model) {
	return _Utils_Tuple2(
		A2(
			$author$project$Update$Helpers$updateRaceBuilderForm,
			model,
			function (f) {
				return _Utils_update(
					f,
					{bV: $author$project$Model$EditMode});
			}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Api$LRT$toInt = function (lrt) {
	switch (lrt) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		case 4:
			return 4;
		case 5:
			return 5;
		case 6:
			return 6;
		case 7:
			return 7;
		case 8:
			return 8;
		case 9:
			return 9;
		case 10:
			return 10;
		case 11:
			return 11;
		case 12:
			return 12;
		default:
			return 13;
	}
};
var $author$project$Api$LeftoverPointsOption$toInt = function (option) {
	switch (option) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		default:
			return 4;
	}
};
var $author$project$Api$PRT$toInt = function (prt) {
	switch (prt) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		case 4:
			return 4;
		case 5:
			return 5;
		case 6:
			return 6;
		case 7:
			return 7;
		case 8:
			return 8;
		default:
			return 9;
	}
};
var $author$project$Api$ResearchLevel$toInt = function (level) {
	switch (level) {
		case 0:
			return 0;
		case 1:
			return 1;
		default:
			return 2;
	}
};
var $author$project$Api$Encode$encodeRaceConfig = function (config) {
	return $elm$json$Json$Encode$object(
		_List_fromArray(
			[
				_Utils_Tuple2(
				'singularName',
				$elm$json$Json$Encode$string(config.fu)),
				_Utils_Tuple2(
				'pluralName',
				$elm$json$Json$Encode$string(config.eV)),
				_Utils_Tuple2(
				'password',
				$elm$json$Json$Encode$string(config.eP)),
				_Utils_Tuple2(
				'icon',
				$elm$json$Json$Encode$int(config.d7)),
				_Utils_Tuple2(
				'prt',
				$elm$json$Json$Encode$int(
					$author$project$Api$PRT$toInt(config.eW))),
				_Utils_Tuple2(
				'lrt',
				A2(
					$elm$json$Json$Encode$list,
					A2($elm$core$Basics$composeL, $elm$json$Json$Encode$int, $author$project$Api$LRT$toInt),
					config.eo)),
				_Utils_Tuple2(
				'gravityCenter',
				$elm$json$Json$Encode$int(config.d_)),
				_Utils_Tuple2(
				'gravityWidth',
				$elm$json$Json$Encode$int(config.d0)),
				_Utils_Tuple2(
				'gravityImmune',
				$elm$json$Json$Encode$bool(config.d$)),
				_Utils_Tuple2(
				'temperatureCenter',
				$elm$json$Json$Encode$int(config.fD)),
				_Utils_Tuple2(
				'temperatureWidth',
				$elm$json$Json$Encode$int(config.fF)),
				_Utils_Tuple2(
				'temperatureImmune',
				$elm$json$Json$Encode$bool(config.fE)),
				_Utils_Tuple2(
				'radiationCenter',
				$elm$json$Json$Encode$int(config.eZ)),
				_Utils_Tuple2(
				'radiationWidth',
				$elm$json$Json$Encode$int(config.e$)),
				_Utils_Tuple2(
				'radiationImmune',
				$elm$json$Json$Encode$bool(config.e_)),
				_Utils_Tuple2(
				'growthRate',
				$elm$json$Json$Encode$int(config.d1)),
				_Utils_Tuple2(
				'colonistsPerResource',
				$elm$json$Json$Encode$int(config.du)),
				_Utils_Tuple2(
				'factoryOutput',
				$elm$json$Json$Encode$int(config.dV)),
				_Utils_Tuple2(
				'factoryCost',
				$elm$json$Json$Encode$int(config.dT)),
				_Utils_Tuple2(
				'factoryCount',
				$elm$json$Json$Encode$int(config.dU)),
				_Utils_Tuple2(
				'factoriesUseLessGerm',
				$elm$json$Json$Encode$bool(config.dS)),
				_Utils_Tuple2(
				'mineOutput',
				$elm$json$Json$Encode$int(config.ev)),
				_Utils_Tuple2(
				'mineCost',
				$elm$json$Json$Encode$int(config.et)),
				_Utils_Tuple2(
				'mineCount',
				$elm$json$Json$Encode$int(config.eu)),
				_Utils_Tuple2(
				'researchEnergy',
				$elm$json$Json$Encode$int(
					$author$project$Api$ResearchLevel$toInt(config.e7))),
				_Utils_Tuple2(
				'researchWeapons',
				$elm$json$Json$Encode$int(
					$author$project$Api$ResearchLevel$toInt(config.e9))),
				_Utils_Tuple2(
				'researchPropulsion',
				$elm$json$Json$Encode$int(
					$author$project$Api$ResearchLevel$toInt(config.e8))),
				_Utils_Tuple2(
				'researchConstruction',
				$elm$json$Json$Encode$int(
					$author$project$Api$ResearchLevel$toInt(config.e5))),
				_Utils_Tuple2(
				'researchElectronics',
				$elm$json$Json$Encode$int(
					$author$project$Api$ResearchLevel$toInt(config.e6))),
				_Utils_Tuple2(
				'researchBiotech',
				$elm$json$Json$Encode$int(
					$author$project$Api$ResearchLevel$toInt(config.e4))),
				_Utils_Tuple2(
				'techsStartHigh',
				$elm$json$Json$Encode$bool(config.fC)),
				_Utils_Tuple2(
				'leftoverPointsOn',
				$elm$json$Json$Encode$int(
					$author$project$Api$LeftoverPointsOption$toInt(config.en)))
			]));
};
var $author$project$Api$Encode$validateRaceConfig = F2(
	function (serverUrl, config) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'config',
					$author$project$Api$Encode$encodeRaceConfig(config))
				]));
	});
var $author$project$Ports$validateRaceConfig = _Platform_outgoingPort('validateRaceConfig', $elm$core$Basics$identity);
var $author$project$Update$RaceBuilder$updateRaceConfigAndValidate = F2(
	function (model, configUpdater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 10)) {
			var form = _v0.a.a;
			var newConfig = configUpdater(form.a9);
			var newModel = _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$RaceBuilderDialog(
							_Utils_update(
								form,
								{a9: newConfig, cF: 'custom'})))
				});
			var _v1 = model.aP;
			if (!_v1.$) {
				var serverUrl = _v1.a;
				return _Utils_Tuple2(
					newModel,
					$author$project$Ports$validateRaceConfig(
						A2($author$project$Api$Encode$validateRaceConfig, serverUrl, newConfig)));
			} else {
				return _Utils_Tuple2(newModel, $elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$performHabButtonAction = F2(
	function (model, btn) {
		var configUpdater = function () {
			switch (btn) {
				case 3:
					return function (c) {
						return _Utils_update(
							c,
							{
								d_: A3($elm$core$Basics$clamp, 0, 100, c.d_ + 1)
							});
					};
				case 2:
					return function (c) {
						return _Utils_update(
							c,
							{
								d_: A3($elm$core$Basics$clamp, 0, 100, c.d_ - 1)
							});
					};
				case 0:
					return function (c) {
						return _Utils_update(
							c,
							{
								d0: A3($elm$core$Basics$clamp, 0, 50, c.d0 + 1)
							});
					};
				case 1:
					return function (c) {
						return _Utils_update(
							c,
							{
								d0: A3($elm$core$Basics$clamp, 0, 50, c.d0 - 1)
							});
					};
				case 7:
					return function (c) {
						return _Utils_update(
							c,
							{
								fD: A3($elm$core$Basics$clamp, 0, 100, c.fD + 1)
							});
					};
				case 6:
					return function (c) {
						return _Utils_update(
							c,
							{
								fD: A3($elm$core$Basics$clamp, 0, 100, c.fD - 1)
							});
					};
				case 4:
					return function (c) {
						return _Utils_update(
							c,
							{
								fF: A3($elm$core$Basics$clamp, 0, 50, c.fF + 1)
							});
					};
				case 5:
					return function (c) {
						return _Utils_update(
							c,
							{
								fF: A3($elm$core$Basics$clamp, 0, 50, c.fF - 1)
							});
					};
				case 11:
					return function (c) {
						return _Utils_update(
							c,
							{
								eZ: A3($elm$core$Basics$clamp, 0, 100, c.eZ + 1)
							});
					};
				case 10:
					return function (c) {
						return _Utils_update(
							c,
							{
								eZ: A3($elm$core$Basics$clamp, 0, 100, c.eZ - 1)
							});
					};
				case 8:
					return function (c) {
						return _Utils_update(
							c,
							{
								e$: A3($elm$core$Basics$clamp, 0, 50, c.e$ + 1)
							});
					};
				default:
					return function (c) {
						return _Utils_update(
							c,
							{
								e$: A3($elm$core$Basics$clamp, 0, 50, c.e$ - 1)
							});
					};
			}
		}();
		return A2($author$project$Update$RaceBuilder$updateRaceConfigAndValidate, model, configUpdater);
	});
var $author$project$Update$RaceBuilder$handleHabButtonPressed = F2(
	function (model, btn) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 10)) {
			var form = _v0.a.a;
			var newForm = _Utils_update(
				form,
				{
					bH: $elm$core$Maybe$Just(btn)
				});
			var modelWithHeld = _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$RaceBuilderDialog(newForm))
				});
			return A2($author$project$Update$RaceBuilder$performHabButtonAction, modelWithHeld, btn);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$handleHabButtonReleased = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 10)) {
		var form = _v0.a.a;
		var newForm = _Utils_update(
			form,
			{bH: $elm$core$Maybe$Nothing});
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$RaceBuilderDialog(newForm))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$RaceBuilder$handleHabButtonTick = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 10)) {
		var form = _v0.a.a;
		var _v1 = form.bH;
		if (!_v1.$) {
			var btn = _v1.a;
			return A2($author$project$Update$RaceBuilder$performHabButtonAction, model, btn);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Api$Encode$getRaceTemplate = F2(
	function (serverUrl, templateName) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'templateName',
					$elm$json$Json$Encode$string(templateName))
				]));
	});
var $author$project$Ports$getRaceTemplate = _Platform_outgoingPort('getRaceTemplate', $elm$core$Basics$identity);
var $author$project$Update$RaceBuilder$handleLoadRaceTemplate = F2(
	function (model, templateName) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{cF: templateName});
					}),
				$author$project$Ports$getRaceTemplate(
					A2($author$project$Api$Encode$getRaceTemplate, serverUrl, templateName)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$IdentityTab = 0;
var $author$project$Model$defaultRaceConfig = {du: 1000, dS: false, dT: 10, dU: 10, dV: 10, d_: 50, d$: false, d0: 35, d1: 15, d7: 1, en: 0, eo: _List_Nil, et: 5, eu: 10, ev: 10, eP: '', eV: 'Humanoids', eW: 9, eZ: 50, e_: false, e$: 35, e4: 1, e5: 1, e6: 1, e7: 1, e8: 1, e9: 1, fu: 'Humanoid', fC: false, fD: 50, fE: false, fF: 35};
var $author$project$Model$emptyHabitabilityDisplay = {d$: false, bC: '', bD: '', bE: '', e_: false, cq: '', cr: '', cs: '', fE: false, c1: '', c2: '', c3: ''};
var $author$project$Model$emptyRaceBuilderForm = function (origin) {
	return {
		aZ: 0,
		a9: $author$project$Model$defaultRaceConfig,
		dN: $elm$core$Maybe$Nothing,
		bH: $elm$core$Maybe$Nothing,
		R: false,
		bV: $author$project$Model$EditMode,
		b7: origin,
		cF: 'humanoid',
		e: false,
		c9: {bo: _List_Nil, bF: $author$project$Model$emptyHabitabilityDisplay, bN: false, bT: _List_Nil, ci: 0, cn: _List_Nil, db: _List_Nil}
	};
};
var $author$project$Update$RaceBuilder$handleOpenRaceBuilder = F2(
	function (model, origin) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			var form = $author$project$Model$emptyRaceBuilderForm(origin);
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$RaceBuilderDialog(form))
					}),
				$author$project$Ports$getRaceTemplate(
					A2($author$project$Api$Encode$getRaceTemplate, serverUrl, 'humanoid')));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$getSessionPlayerRace = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$getSessionPlayerRace = _Platform_outgoingPort('getSessionPlayerRace', $elm$core$Basics$identity);
var $author$project$Update$RaceBuilder$handleRaceBuilderSaved = F2(
	function (model, result) {
		if (!result.$) {
			var _v1 = _Utils_Tuple2(model.bk, model.aP);
			if (((!_v1.a.$) && (_v1.a.a.$ === 10)) && (!_v1.b.$)) {
				var form = _v1.a.a.a;
				var serverUrl = _v1.b.a;
				var baseCmds = _List_fromArray(
					[
						$author$project$Ports$getRaces(serverUrl)
					]);
				var allCmds = function () {
					var _v2 = form.b7;
					if (_v2.$ === 1) {
						var sessionId = _v2.a;
						return _Utils_ap(
							baseCmds,
							_List_fromArray(
								[
									$author$project$Ports$getSessions(serverUrl),
									$author$project$Ports$getSessionPlayerRace(
									A2($author$project$Api$Encode$getSessionPlayerRace, serverUrl, sessionId))
								]));
					} else {
						return baseCmds;
					}
				}();
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bk: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$batch(allCmds));
			} else {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bk: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								e: false
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$handleRaceBuilderValidationReceived = F2(
	function (model, result) {
		if (!result.$) {
			var validation = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{c9: validation});
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err)
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$handleRaceFileLoaded = F2(
	function (model, result) {
		if (!result.$) {
			var config = result.a;
			var _v1 = model.aP;
			if (!_v1.$) {
				var serverUrl = _v1.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateRaceBuilderForm,
						model,
						function (f) {
							return _Utils_update(
								f,
								{a9: config, R: false});
						}),
					$author$project$Ports$validateRaceConfig(
						A2($author$project$Api$Encode$validateRaceConfig, serverUrl, config)));
			} else {
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateRaceBuilderForm,
						model,
						function (f) {
							return _Utils_update(
								f,
								{a9: config, R: false});
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								R: false
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$handleRaceTemplateLoaded = F2(
	function (model, result) {
		if (!result.$) {
			var config = result.a;
			var newModel = A2(
				$author$project$Update$Helpers$updateRaceBuilderForm,
				model,
				function (f) {
					return _Utils_update(
						f,
						{a9: config});
				});
			var _v1 = model.aP;
			if (!_v1.$) {
				var serverUrl = _v1.a;
				return _Utils_Tuple2(
					newModel,
					$author$project$Ports$validateRaceConfig(
						A2($author$project$Api$Encode$validateRaceConfig, serverUrl, config)));
			} else {
				return _Utils_Tuple2(newModel, $elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								cF: 'custom'
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$handleSelectCustomTemplate = function (model) {
	return _Utils_Tuple2(
		A2(
			$author$project$Update$Helpers$updateRaceBuilderForm,
			model,
			function (f) {
				return _Utils_update(
					f,
					{cF: 'custom'});
			}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Update$RaceBuilder$handleSelectRaceBuilderTab = F2(
	function (model, tab) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRaceBuilderForm,
				model,
				function (f) {
					return _Utils_update(
						f,
						{aZ: tab});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Api$Encode$buildAndSaveRace = F3(
	function (serverUrl, config, maybeSessionId) {
		return $elm$json$Json$Encode$object(
			_Utils_ap(
				_List_fromArray(
					[
						_Utils_Tuple2(
						'serverUrl',
						$elm$json$Json$Encode$string(serverUrl)),
						_Utils_Tuple2(
						'config',
						$author$project$Api$Encode$encodeRaceConfig(config))
					]),
				function () {
					if (!maybeSessionId.$) {
						var sessionId = maybeSessionId.a;
						return _List_fromArray(
							[
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]);
					} else {
						return _List_Nil;
					}
				}()));
	});
var $author$project$Ports$buildAndSaveRace = _Platform_outgoingPort('buildAndSaveRace', $elm$core$Basics$identity);
var $author$project$Update$RaceBuilder$handleSubmitRaceBuilder = function (model) {
	var _v0 = _Utils_Tuple2(model.bk, model.aP);
	if (((!_v0.a.$) && (_v0.a.a.$ === 10)) && (!_v0.b.$)) {
		var form = _v0.a.a.a;
		var serverUrl = _v0.b.a;
		if (form.c9.bN) {
			var maybeSessionId = function () {
				var _v1 = form.b7;
				if (_v1.$ === 1) {
					var sessionId = _v1.a;
					return $elm$core$Maybe$Just(sessionId);
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRaceBuilderForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{dN: $elm$core$Maybe$Nothing, e: true});
					}),
				$author$project$Ports$buildAndSaveRace(
					A3($author$project$Api$Encode$buildAndSaveRace, serverUrl, form.a9, maybeSessionId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $elm$core$List$any = F2(
	function (isOkay, list) {
		any:
		while (true) {
			if (!list.b) {
				return false;
			} else {
				var x = list.a;
				var xs = list.b;
				if (isOkay(x)) {
					return true;
				} else {
					var $temp$isOkay = isOkay,
						$temp$list = xs;
					isOkay = $temp$isOkay;
					list = $temp$list;
					continue any;
				}
			}
		}
	});
var $elm$core$List$member = F2(
	function (x, xs) {
		return A2(
			$elm$core$List$any,
			function (a) {
				return _Utils_eq(a, x);
			},
			xs);
	});
var $author$project$Update$RaceBuilder$handleToggleRaceBuilderLRT = F2(
	function (model, lrt) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return A2($elm$core$List$member, lrt, c.eo) ? _Utils_update(
					c,
					{
						eo: A2(
							$elm$core$List$filter,
							function (l) {
								return !_Utils_eq(l, lrt);
							},
							c.eo)
					}) : _Utils_update(
					c,
					{
						eo: A2($elm$core$List$cons, lrt, c.eo)
					});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderColonistsPerResource = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{du: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoriesUseLessGerm = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{dS: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoryCost = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{dT: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoryCount = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{dU: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoryOutput = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{dV: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderGravityCenter = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{d_: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderGravityImmune = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{d$: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderGravityWidth = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{d0: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderGrowthRate = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{d1: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderIcon = F2(
	function (model, icon) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{d7: icon});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderLeftoverPoints = F2(
	function (model, option) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{en: option});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderMineCost = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{et: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderMineCount = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{eu: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderMineOutput = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{ev: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderPRT = F2(
	function (model, prt) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{eW: prt});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderPassword = F2(
	function (model, password) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{eP: password});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderPluralName = F2(
	function (model, name) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{eV: name});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderRadiationCenter = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{eZ: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderRadiationImmune = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e_: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderRadiationWidth = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e$: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchBiotech = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e4: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchConstruction = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e5: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchElectronics = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e6: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchEnergy = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e7: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchPropulsion = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e8: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchWeapons = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{e9: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderSingularName = F2(
	function (model, name) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{fu: name});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderTechsStartHigh = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{fC: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderTemperatureCenter = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{fD: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderTemperatureImmune = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{fE: val});
			});
	});
var $author$project$Update$RaceBuilder$handleUpdateRaceBuilderTemperatureWidth = F2(
	function (model, val) {
		return A2(
			$author$project$Update$RaceBuilder$updateRaceConfigAndValidate,
			model,
			function (c) {
				return _Utils_update(
					c,
					{fF: val});
			});
	});
var $author$project$Model$FromRacesDialog = {$: 0};
var $author$project$Model$ViewMode = function (a) {
	return {$: 1, a: a};
};
var $author$project$Api$Encode$loadRaceFileConfig = F2(
	function (serverUrl, raceId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'raceId',
					$elm$json$Json$Encode$string(raceId))
				]));
	});
var $author$project$Ports$loadRaceFileConfig = _Platform_outgoingPort('loadRaceFileConfig', $elm$core$Basics$identity);
var $author$project$Update$RaceBuilder$handleViewRaceInBuilder = F3(
	function (model, raceId, raceName) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			var form = {
				aZ: 0,
				a9: $author$project$Model$defaultRaceConfig,
				dN: $elm$core$Maybe$Nothing,
				bH: $elm$core$Maybe$Nothing,
				R: true,
				bV: $author$project$Model$ViewMode(
					{eY: raceId, ax: raceName}),
				b7: $author$project$Model$FromRacesDialog,
				cF: 'custom',
				e: false,
				c9: {bo: _List_Nil, bF: $author$project$Model$emptyHabitabilityDisplay, bN: false, bT: _List_Nil, ci: 0, cn: _List_Nil, db: _List_Nil}
			};
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$RaceBuilderDialog(form))
					}),
				$author$project$Ports$loadRaceFileConfig(
					A2($author$project$Api$Encode$loadRaceFileConfig, serverUrl, raceId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$RaceBuilder$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var origin = msg.a;
				return A2($author$project$Update$RaceBuilder$handleOpenRaceBuilder, model, origin);
			case 1:
				var tab = msg.a;
				return A2($author$project$Update$RaceBuilder$handleSelectRaceBuilderTab, model, tab);
			case 2:
				var templateName = msg.a;
				return A2($author$project$Update$RaceBuilder$handleLoadRaceTemplate, model, templateName);
			case 3:
				var result = msg.a;
				return A2($author$project$Update$RaceBuilder$handleRaceTemplateLoaded, model, result);
			case 4:
				return $author$project$Update$RaceBuilder$handleSelectCustomTemplate(model);
			case 5:
				var name = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderSingularName, model, name);
			case 6:
				var name = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderPluralName, model, name);
			case 7:
				var password = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderPassword, model, password);
			case 8:
				var icon = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderIcon, model, icon);
			case 9:
				var option = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderLeftoverPoints, model, option);
			case 10:
				var prt = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderPRT, model, prt);
			case 11:
				var lrt = msg.a;
				return A2($author$project$Update$RaceBuilder$handleToggleRaceBuilderLRT, model, lrt);
			case 12:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderGravityCenter, model, val);
			case 13:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderGravityWidth, model, val);
			case 14:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderGravityImmune, model, val);
			case 15:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderTemperatureCenter, model, val);
			case 16:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderTemperatureWidth, model, val);
			case 17:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderTemperatureImmune, model, val);
			case 18:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderRadiationCenter, model, val);
			case 19:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderRadiationWidth, model, val);
			case 20:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderRadiationImmune, model, val);
			case 21:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderGrowthRate, model, val);
			case 22:
				var btn = msg.a;
				return A2($author$project$Update$RaceBuilder$handleHabButtonPressed, model, btn);
			case 23:
				return $author$project$Update$RaceBuilder$handleHabButtonReleased(model);
			case 24:
				return $author$project$Update$RaceBuilder$handleHabButtonTick(model);
			case 25:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderColonistsPerResource, model, val);
			case 26:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoryOutput, model, val);
			case 27:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoryCost, model, val);
			case 28:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoryCount, model, val);
			case 29:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderFactoriesUseLessGerm, model, val);
			case 30:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderMineOutput, model, val);
			case 31:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderMineCost, model, val);
			case 32:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderMineCount, model, val);
			case 33:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchEnergy, model, val);
			case 34:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchWeapons, model, val);
			case 35:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchPropulsion, model, val);
			case 36:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchConstruction, model, val);
			case 37:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchElectronics, model, val);
			case 38:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderResearchBiotech, model, val);
			case 39:
				var val = msg.a;
				return A2($author$project$Update$RaceBuilder$handleUpdateRaceBuilderTechsStartHigh, model, val);
			case 40:
				var result = msg.a;
				return A2($author$project$Update$RaceBuilder$handleRaceBuilderValidationReceived, model, result);
			case 41:
				var raceId = msg.a;
				var raceName = msg.b;
				return A3($author$project$Update$RaceBuilder$handleViewRaceInBuilder, model, raceId, raceName);
			case 42:
				var result = msg.a;
				return A2($author$project$Update$RaceBuilder$handleRaceFileLoaded, model, result);
			case 43:
				return $author$project$Update$RaceBuilder$handleCreateRaceFromExisting(model);
			case 44:
				return $author$project$Update$RaceBuilder$handleSubmitRaceBuilder(model);
			default:
				var result = msg.a;
				return A2($author$project$Update$RaceBuilder$handleRaceBuilderSaved, model, result);
		}
	});
var $author$project$Ports$deleteRace = _Platform_outgoingPort('deleteRace', $elm$core$Basics$identity);
var $author$project$Update$Races$handleDeleteRace = F2(
	function (model, raceId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$deleteRace(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'raceId',
								$elm$json$Json$Encode$string(raceId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$downloadRace = _Platform_outgoingPort('downloadRace', $elm$core$Basics$identity);
var $author$project$Update$Races$handleDownloadRace = F2(
	function (model, raceId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$downloadRace(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'raceId',
								$elm$json$Json$Encode$string(raceId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Races$handleGotRaces = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var races = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{cp: races});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{cp: _List_Nil});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Races$handleGotSessionPlayerRace = F4(
	function (model, serverUrl, sessionId, result) {
		if (!result.$) {
			var race = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{
										cQ: A3($elm$core$Dict$insert, sessionId, race, sd.cQ)
									});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$RacesDialog = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Races$handleOpenRacesDialog = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$RacesDialog($elm$core$Maybe$Nothing))
				}),
			$author$project$Ports$getRaces(serverUrl));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$emptySetupRaceForm = function (sessionId) {
	return {dN: $elm$core$Maybe$Nothing, cD: $elm$core$Maybe$Nothing, fk: sessionId, e: false};
};
var $author$project$Update$Races$handleOpenSetupRaceDialog = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$SetupRaceDialog(
								$author$project$Model$emptySetupRaceForm(sessionId)))
					}),
				$author$project$Ports$getRaces(serverUrl));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Races$handleRaceDeleted = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$RacesDialog($elm$core$Maybe$Nothing))
					}),
				$author$project$Ports$getRaces(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$RacesDialog(
								$elm$core$Maybe$Just(err)))
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Races$handleRaceDownloaded = F2(
	function (model, result) {
		if (!result.$) {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Races$handleRaceUploaded = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var newRace = result.a;
			var currentData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{
										cp: A2($elm$core$List$cons, newRace, currentData.cp)
									});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Helpers$updateSetupRaceForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 9)) {
			var form = _v0.a.a;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$SetupRaceDialog(
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$Races$handleSelectRaceForSession = F2(
	function (model, raceId) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateSetupRaceForm,
				model,
				function (f) {
					return _Utils_update(
						f,
						{
							cD: $elm$core$Maybe$Just(raceId)
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Races$handleSetupRaceResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var sessionId = function () {
				var _v2 = model.bk;
				if ((!_v2.$) && (_v2.a.$ === 9)) {
					var form = _v2.a.a;
					return $elm$core$Maybe$Just(form.fk);
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			var cmds = function () {
				if (!sessionId.$) {
					var sid = sessionId.a;
					return $elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								$author$project$Ports$getSessions(serverUrl),
								$author$project$Ports$getSessionPlayerRace(
								A2($author$project$Api$Encode$getSessionPlayerRace, serverUrl, sid))
							]));
				} else {
					return $author$project$Ports$getSessions(serverUrl);
				}
			}();
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{bk: $elm$core$Maybe$Nothing}),
				cmds);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateSetupRaceForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								e: false
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$setSessionRace = _Platform_outgoingPort('setSessionRace', $elm$core$Basics$identity);
var $author$project$Update$Races$handleSubmitSetupRace = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 9)) {
		var form = _v0.a.a;
		var _v1 = _Utils_Tuple2(model.aP, form.cD);
		if ((!_v1.a.$) && (!_v1.b.$)) {
			var serverUrl = _v1.a.a;
			var raceId = _v1.b.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateSetupRaceForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{dN: $elm$core$Maybe$Nothing, e: true});
					}),
				$author$project$Ports$setSessionRace(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(form.fk)),
								_Utils_Tuple2(
								'raceId',
								$elm$json$Json$Encode$string(raceId))
							]))));
		} else {
			return _Utils_Tuple2(
				A2($author$project$Update$Helpers$updateDialogError, model, 'Please select a race'),
				$elm$core$Platform$Cmd$none);
		}
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Ports$uploadAndSetSessionRace = _Platform_outgoingPort('uploadAndSetSessionRace', $elm$core$Basics$identity);
var $author$project$Update$Races$handleUploadAndSetRace = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 9)) {
		var form = _v0.a.a;
		var _v1 = model.aP;
		if (!_v1.$) {
			var serverUrl = _v1.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$uploadAndSetSessionRace(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(form.fk))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Ports$uploadRace = _Platform_outgoingPort('uploadRace', $elm$core$Basics$identity);
var $author$project$Update$Races$handleUploadRace = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		return _Utils_Tuple2(
			model,
			$author$project$Ports$uploadRace(
				$elm$json$Json$Encode$object(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'serverUrl',
							$elm$json$Json$Encode$string(serverUrl))
						]))));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Races$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return $author$project$Update$Races$handleOpenRacesDialog(model);
			case 1:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Races$handleGotRaces, model, serverUrl, result);
			case 2:
				return $author$project$Update$Races$handleUploadRace(model);
			case 3:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Races$handleRaceUploaded, model, serverUrl, result);
			case 4:
				var raceId = msg.a;
				return A2($author$project$Update$Races$handleDownloadRace, model, raceId);
			case 5:
				var result = msg.a;
				return A2($author$project$Update$Races$handleRaceDownloaded, model, result);
			case 6:
				var raceId = msg.a;
				return A2($author$project$Update$Races$handleDeleteRace, model, raceId);
			case 7:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Races$handleRaceDeleted, model, serverUrl, result);
			case 8:
				var sessionId = msg.a;
				return A2($author$project$Update$Races$handleOpenSetupRaceDialog, model, sessionId);
			case 9:
				var raceId = msg.a;
				return A2($author$project$Update$Races$handleSelectRaceForSession, model, raceId);
			case 10:
				return $author$project$Update$Races$handleSubmitSetupRace(model);
			case 11:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Races$handleSetupRaceResult, model, serverUrl, result);
			case 12:
				return $author$project$Update$Races$handleUploadAndSetRace(model);
			default:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var result = msg.c;
				return A4($author$project$Update$Races$handleGotSessionPlayerRace, model, serverUrl, sessionId, result);
		}
	});
var $author$project$Update$Helpers$updateRulesForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 11)) {
			var form = _v0.a.a;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$RulesDialog(
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$Rules$handleGotRules = F4(
	function (model, serverUrl, sessionId, result) {
		if (!result.$) {
			var rules = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: function () {
							var _v1 = model.bk;
							if ((!_v1.$) && (_v1.a.$ === 11)) {
								var form = _v1.a.a;
								return $elm$core$Maybe$Just(
									$author$project$Model$RulesDialog(
										_Utils_update(
											form,
											{R: false, fd: rules})));
							} else {
								var other = _v1;
								return other;
							}
						}(),
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{
										cR: A3($elm$core$Dict$insert, sessionId, rules, sd.cR)
									});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRulesForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								R: false
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Rules$defaultRules = {dg: false, dv: false, dz: 1, dY: false, eq: false, eC: false, eX: false, e0: $elm$core$Maybe$Nothing, fv: false, fw: 1, fK: 1, fS: true, fT: 4, fU: 22, fV: true, fW: 100, fX: false, fY: 11000, fZ: false, f_: 100, f$: false, f0: 100, f1: 50, f2: false, f3: 100, f4: true, f5: 60, f6: 1};
var $author$project$Update$Rules$handleOpenRulesDialog = F3(
	function (model, sessionId, rulesIsSet) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			var currentData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
			var currentUserId = function () {
				var _v5 = currentData.an;
				if (_v5.$ === 2) {
					var info = _v5.a;
					return $elm$core$Maybe$Just(info.fO);
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			var isManager = function () {
				var _v4 = _Utils_Tuple2(
					currentUserId,
					A2($author$project$Model$getSessionById, sessionId, currentData.cU));
				if ((!_v4.a.$) && (!_v4.b.$)) {
					var userId = _v4.a.a;
					var session = _v4.b.a;
					return A2($elm$core$List$member, userId, session.ep);
				} else {
					return false;
				}
			}();
			var cachedRules = A2($elm$core$Dict$get, sessionId, currentData.cR);
			var _v1 = function () {
				var _v2 = _Utils_Tuple2(rulesIsSet, cachedRules);
				if (_v2.a) {
					if (!_v2.b.$) {
						var rules = _v2.b.a;
						return _Utils_Tuple2(
							{dN: $elm$core$Maybe$Nothing, ei: isManager, R: false, fd: rules, fk: sessionId, e: false},
							$elm$core$Platform$Cmd$none);
					} else {
						var _v3 = _v2.b;
						return _Utils_Tuple2(
							{dN: $elm$core$Maybe$Nothing, ei: isManager, R: true, fd: $author$project$Api$Rules$defaultRules, fk: sessionId, e: false},
							$author$project$Ports$getRules(
								A2($author$project$Api$Encode$getRules, serverUrl, sessionId)));
					}
				} else {
					return _Utils_Tuple2(
						{dN: $elm$core$Maybe$Nothing, ei: isManager, R: false, fd: $author$project$Api$Rules$defaultRules, fk: sessionId, e: false},
						$elm$core$Platform$Cmd$none);
				}
			}();
			var initialForm = _v1.a;
			var cmd = _v1.b;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$RulesDialog(initialForm))
					}),
				cmd);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Rules$handleRulesSet = F3(
	function (model, serverUrl, result) {
		var _v0 = _Utils_Tuple2(result, model.bk);
		if (!_v0.a.$) {
			if ((!_v0.b.$) && (_v0.b.a.$ === 11)) {
				var rules = _v0.a.a;
				var form = _v0.b.a.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Nothing,
							aQ: A3(
								$author$project$Model$updateServerData,
								serverUrl,
								function (sd) {
									return _Utils_update(
										sd,
										{
											cR: A3($elm$core$Dict$insert, form.fk, rules, sd.cR)
										});
								},
								model.aQ)
						}),
					$author$project$Ports$getSession(
						A2($author$project$Api$Encode$getSession, serverUrl, form.fk)));
			} else {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bk: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			var err = _v0.a.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRulesForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								e: false
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$encodeMaybeInt = F2(
	function (key, maybeVal) {
		if (!maybeVal.$) {
			var val = maybeVal.a;
			return _List_fromArray(
				[
					_Utils_Tuple2(
					key,
					$elm$json$Json$Encode$int(val))
				]);
		} else {
			return _List_Nil;
		}
	});
var $author$project$Api$Density$toInt = function (density) {
	switch (density) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $author$project$Api$StartingDistance$toInt = function (distance) {
	switch (distance) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		default:
			return 3;
	}
};
var $author$project$Api$UniverseSize$toInt = function (size) {
	switch (size) {
		case 0:
			return 0;
		case 1:
			return 1;
		case 2:
			return 2;
		case 3:
			return 3;
		default:
			return 4;
	}
};
var $author$project$Api$Encode$encodeRules = function (r) {
	return $elm$json$Json$Encode$object(
		_Utils_ap(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'universeSize',
					$elm$json$Json$Encode$int(
						$author$project$Api$UniverseSize$toInt(r.fK))),
					_Utils_Tuple2(
					'density',
					$elm$json$Json$Encode$int(
						$author$project$Api$Density$toInt(r.dz))),
					_Utils_Tuple2(
					'startingDistance',
					$elm$json$Json$Encode$int(
						$author$project$Api$StartingDistance$toInt(r.fw)))
				]),
			_Utils_ap(
				A2($author$project$Api$Encode$encodeMaybeInt, 'randomSeed', r.e0),
				_List_fromArray(
					[
						_Utils_Tuple2(
						'maximumMinerals',
						$elm$json$Json$Encode$bool(r.eq)),
						_Utils_Tuple2(
						'slowerTechAdvances',
						$elm$json$Json$Encode$bool(r.fv)),
						_Utils_Tuple2(
						'acceleratedBbsPlay',
						$elm$json$Json$Encode$bool(r.dg)),
						_Utils_Tuple2(
						'noRandomEvents',
						$elm$json$Json$Encode$bool(r.eC)),
						_Utils_Tuple2(
						'computerPlayersFormAlliances',
						$elm$json$Json$Encode$bool(r.dv)),
						_Utils_Tuple2(
						'publicPlayerScores',
						$elm$json$Json$Encode$bool(r.eX)),
						_Utils_Tuple2(
						'galaxyClumping',
						$elm$json$Json$Encode$bool(r.dY)),
						_Utils_Tuple2(
						'vcOwnsPercentOfPlanets',
						$elm$json$Json$Encode$bool(r.f4)),
						_Utils_Tuple2(
						'vcOwnsPercentOfPlanetsValue',
						$elm$json$Json$Encode$int(r.f5)),
						_Utils_Tuple2(
						'vcAttainTechInFields',
						$elm$json$Json$Encode$bool(r.fS)),
						_Utils_Tuple2(
						'vcAttainTechInFieldsTechValue',
						$elm$json$Json$Encode$int(r.fU)),
						_Utils_Tuple2(
						'vcAttainTechInFieldsFieldsValue',
						$elm$json$Json$Encode$int(r.fT)),
						_Utils_Tuple2(
						'vcExceedScoreOf',
						$elm$json$Json$Encode$bool(r.fX)),
						_Utils_Tuple2(
						'vcExceedScoreOfValue',
						$elm$json$Json$Encode$int(r.fY)),
						_Utils_Tuple2(
						'vcExceedNextPlayerScoreBy',
						$elm$json$Json$Encode$bool(r.fV)),
						_Utils_Tuple2(
						'vcExceedNextPlayerScoreByValue',
						$elm$json$Json$Encode$int(r.fW)),
						_Utils_Tuple2(
						'vcHasProductionCapacityOf',
						$elm$json$Json$Encode$bool(r.fZ)),
						_Utils_Tuple2(
						'vcHasProductionCapacityOfValue',
						$elm$json$Json$Encode$int(r.f_)),
						_Utils_Tuple2(
						'vcOwnsCapitalShips',
						$elm$json$Json$Encode$bool(r.f2)),
						_Utils_Tuple2(
						'vcOwnsCapitalShipsValue',
						$elm$json$Json$Encode$int(r.f3)),
						_Utils_Tuple2(
						'vcHaveHighestScoreAfterYears',
						$elm$json$Json$Encode$bool(r.f$)),
						_Utils_Tuple2(
						'vcHaveHighestScoreAfterYearsValue',
						$elm$json$Json$Encode$int(r.f0)),
						_Utils_Tuple2(
						'vcWinnerMustMeet',
						$elm$json$Json$Encode$int(r.f6)),
						_Utils_Tuple2(
						'vcMinYearsBeforeWinner',
						$elm$json$Json$Encode$int(r.f1))
					]))));
};
var $author$project$Api$Encode$setRules = F3(
	function (serverUrl, sessionId, rulesData) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId)),
					_Utils_Tuple2(
					'rules',
					$author$project$Api$Encode$encodeRules(rulesData))
				]));
	});
var $author$project$Ports$setRules = _Platform_outgoingPort('setRules', $elm$core$Basics$identity);
var $author$project$Update$Rules$handleSubmitRules = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 11)) {
		var form = _v0.a.a;
		var _v1 = model.aP;
		if (!_v1.$) {
			var serverUrl = _v1.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateRulesForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{dN: $elm$core$Maybe$Nothing, e: true});
					}),
				$author$project$Ports$setRules(
					A3($author$project$Api$Encode$setRules, serverUrl, form.fk, form.fd)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Helpers$updateRules = F2(
	function (model, rulesUpdater) {
		return A2(
			$author$project$Update$Helpers$updateRulesForm,
			model,
			function (form) {
				return _Utils_update(
					form,
					{
						fd: rulesUpdater(form.fd)
					});
			});
	});
var $author$project$Update$Rules$handleUpdateRulesAcceleratedBbsPlay = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{dg: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesComputerPlayersFormAlliances = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{dv: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesDensity = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{dz: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesGalaxyClumping = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{dY: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesMaximumMinerals = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{eq: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesNoRandomEvents = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{eC: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesPublicPlayerScores = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{eX: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesSlowerTechAdvances = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fv: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesStartingDistance = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fw: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesUniverseSize = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fK: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcAttainTechInFields = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fS: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcAttainTechInFieldsFieldsValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							fT: A2(
								$elm$core$Maybe$withDefault,
								r.fT,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcAttainTechInFieldsTechValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							fU: A2(
								$elm$core$Maybe$withDefault,
								r.fU,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcExceedNextPlayerScoreBy = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fV: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcExceedNextPlayerScoreByValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							fW: A2(
								$elm$core$Maybe$withDefault,
								r.fW,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcExceedScoreOf = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fX: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcExceedScoreOfValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							fY: A2(
								$elm$core$Maybe$withDefault,
								r.fY,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcHasProductionCapacityOf = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{fZ: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcHasProductionCapacityOfValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							f_: A2(
								$elm$core$Maybe$withDefault,
								r.f_,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcHaveHighestScoreAfterYears = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{f$: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcHaveHighestScoreAfterYearsValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							f0: A2(
								$elm$core$Maybe$withDefault,
								r.f0,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcMinYearsBeforeWinner = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							f1: A2(
								$elm$core$Maybe$withDefault,
								r.f1,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcOwnsCapitalShips = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{f2: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcOwnsCapitalShipsValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							f3: A2(
								$elm$core$Maybe$withDefault,
								r.f3,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcOwnsPercentOfPlanets = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{f4: val});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcOwnsPercentOfPlanetsValue = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							f5: A2(
								$elm$core$Maybe$withDefault,
								r.f5,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$handleUpdateRulesVcWinnerMustMeet = F2(
	function (model, val) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateRules,
				model,
				function (r) {
					return _Utils_update(
						r,
						{
							f6: A2(
								$elm$core$Maybe$withDefault,
								r.f6,
								$elm$core$String$toInt(val))
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Rules$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sessionId = msg.a;
				var rulesIsSet = msg.b;
				return A3($author$project$Update$Rules$handleOpenRulesDialog, model, sessionId, rulesIsSet);
			case 1:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var result = msg.c;
				return A4($author$project$Update$Rules$handleGotRules, model, serverUrl, sessionId, result);
			case 2:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesUniverseSize, model, val);
			case 3:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesDensity, model, val);
			case 4:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesStartingDistance, model, val);
			case 5:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesMaximumMinerals, model, val);
			case 6:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesSlowerTechAdvances, model, val);
			case 7:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesAcceleratedBbsPlay, model, val);
			case 8:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesNoRandomEvents, model, val);
			case 9:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesComputerPlayersFormAlliances, model, val);
			case 10:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesPublicPlayerScores, model, val);
			case 11:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesGalaxyClumping, model, val);
			case 12:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcOwnsPercentOfPlanets, model, val);
			case 13:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcOwnsPercentOfPlanetsValue, model, val);
			case 14:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcAttainTechInFields, model, val);
			case 15:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcAttainTechInFieldsTechValue, model, val);
			case 16:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcAttainTechInFieldsFieldsValue, model, val);
			case 17:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcExceedScoreOf, model, val);
			case 18:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcExceedScoreOfValue, model, val);
			case 19:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcExceedNextPlayerScoreBy, model, val);
			case 20:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcExceedNextPlayerScoreByValue, model, val);
			case 21:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcHasProductionCapacityOf, model, val);
			case 22:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcHasProductionCapacityOfValue, model, val);
			case 23:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcOwnsCapitalShips, model, val);
			case 24:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcOwnsCapitalShipsValue, model, val);
			case 25:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcHaveHighestScoreAfterYears, model, val);
			case 26:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcHaveHighestScoreAfterYearsValue, model, val);
			case 27:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcWinnerMustMeet, model, val);
			case 28:
				var val = msg.a;
				return A2($author$project$Update$Rules$handleUpdateRulesVcMinYearsBeforeWinner, model, val);
			case 29:
				return $author$project$Update$Rules$handleSubmitRules(model);
			default:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Rules$handleRulesSet, model, serverUrl, result);
		}
	});
var $author$project$Model$RemoveServerDialog = F2(
	function (a, b) {
		return {$: 2, a: a, b: b};
	});
var $author$project$Ports$addDefaultServer = _Platform_outgoingPort(
	'addDefaultServer',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Api$Encode$addServer = F2(
	function (name, url) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'name',
					$elm$json$Json$Encode$string(name)),
					_Utils_Tuple2(
					'url',
					$elm$json$Json$Encode$string(url))
				]));
	});
var $author$project$Ports$addServer = _Platform_outgoingPort('addServer', $elm$core$Basics$identity);
var $author$project$Model$emptyServerForm = {dN: $elm$core$Maybe$Nothing, ey: '', b8: $elm$core$Maybe$Nothing, e: false, fM: ''};
var $author$project$Ports$getAppSettings = _Platform_outgoingPort(
	'getAppSettings',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Model$isConnected = F2(
	function (serverUrl, data) {
		var _v0 = A2($author$project$Model$getConnectionState, serverUrl, data);
		if (_v0.$ === 2) {
			return true;
		} else {
			return false;
		}
	});
var $author$project$Api$Session$isStarted = function (session) {
	return session.aT === 1;
};
var $author$project$Ports$removeServer = _Platform_outgoingPort('removeServer', $elm$json$Json$Encode$string);
var $author$project$Api$Encode$updateServer = F3(
	function (oldUrl, name, newUrl) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'oldUrl',
					$elm$json$Json$Encode$string(oldUrl)),
					_Utils_Tuple2(
					'name',
					$elm$json$Json$Encode$string(name)),
					_Utils_Tuple2(
					'url',
					$elm$json$Json$Encode$string(newUrl))
				]));
	});
var $author$project$Ports$updateServer = _Platform_outgoingPort('updateServer', $elm$core$Basics$identity);
var $author$project$Update$Helpers$updateServerForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		_v0$2:
		while (true) {
			if (!_v0.$) {
				switch (_v0.a.$) {
					case 0:
						var form = _v0.a.a;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									$author$project$Model$AddServerDialog(
										updater(form)))
							});
					case 1:
						var _v1 = _v0.a;
						var url = _v1.a;
						var form = _v1.b;
						return _Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Just(
									A2(
										$author$project$Model$EditServerDialog,
										url,
										updater(form)))
							});
					default:
						break _v0$2;
				}
			} else {
				break _v0$2;
			}
		}
		return model;
	});
var $author$project$Update$Server$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var result = msg.a;
				if (!result.$) {
					var servers = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{dN: $elm$core$Maybe$Nothing, R: false, cJ: servers}),
						$author$project$Ports$getAppSettings(0));
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								dN: $elm$core$Maybe$Just(err),
								R: false
							}),
						$elm$core$Platform$Cmd$none);
				}
			case 1:
				var serverUrl = msg.a;
				var serverDataWithSavedView = function () {
					var _v8 = _Utils_Tuple2(model.aP, model.cK);
					if (!_v8.a.$) {
						if (!_v8.b.$) {
							var prevServerUrl = _v8.a.a;
							var detail = _v8.b.a;
							return A3(
								$author$project$Model$updateServerData,
								prevServerUrl,
								function (sd) {
									return _Utils_update(
										sd,
										{
											bS: $elm$core$Maybe$Just(detail.fk)
										});
								},
								model.aQ);
						} else {
							var prevServerUrl = _v8.a.a;
							var _v9 = _v8.b;
							return A3(
								$author$project$Model$updateServerData,
								prevServerUrl,
								function (sd) {
									return _Utils_update(
										sd,
										{bS: $elm$core$Maybe$Nothing});
								},
								model.aQ);
						}
					} else {
						return model.aQ;
					}
				}();
				var newServerData = A2($author$project$Model$getServerData, serverUrl, serverDataWithSavedView);
				var maybeServer = A2($author$project$Model$getServerByUrl, serverUrl, model.cJ);
				var _v2 = function () {
					var _v3 = newServerData.bS;
					if (!_v3.$) {
						var sessionId = _v3.a;
						var _v4 = $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (s) {
									return _Utils_eq(s.d9, sessionId);
								},
								newServerData.cU));
						if (!_v4.$) {
							var session = _v4.a;
							return _Utils_Tuple2(
								$elm$core$Maybe$Just(
									{
										dE: $elm$core$Maybe$Nothing,
										eU: !$author$project$Api$Session$isStarted(session),
										fk: sessionId,
										fo: false
									}),
								$elm$core$Maybe$Just(sessionId));
						} else {
							return _Utils_Tuple2($elm$core$Maybe$Nothing, $elm$core$Maybe$Nothing);
						}
					} else {
						return _Utils_Tuple2($elm$core$Maybe$Nothing, $elm$core$Maybe$Nothing);
					}
				}();
				var restoredSessionDetail = _v2.a;
				var restoredSelectedSessionId = _v2.b;
				var finalServerData = function () {
					var _v6 = _Utils_Tuple2(newServerData.bS, restoredSessionDetail);
					if ((!_v6.a.$) && (_v6.b.$ === 1)) {
						var _v7 = _v6.b;
						return A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{bS: $elm$core$Maybe$Nothing});
							},
							serverDataWithSavedView);
					} else {
						return serverDataWithSavedView;
					}
				}();
				var newModel = _Utils_update(
					model,
					{
						bb: $elm$core$Maybe$Nothing,
						aP: $elm$core$Maybe$Just(serverUrl),
						cE: restoredSelectedSessionId,
						aQ: finalServerData,
						cK: restoredSessionDetail
					});
				if (A2($author$project$Model$isConnected, serverUrl, model.aQ)) {
					return _Utils_Tuple2(newModel, $elm$core$Platform$Cmd$none);
				} else {
					if (!maybeServer.$) {
						var server = maybeServer.a;
						return server.d2 ? _Utils_Tuple2(
							_Utils_update(
								newModel,
								{
									aQ: A3(
										$author$project$Model$updateServerData,
										serverUrl,
										function (sd) {
											return _Utils_update(
												sd,
												{an: $author$project$Model$Connecting});
										},
										newModel.aQ)
								}),
							$author$project$Ports$autoConnect(serverUrl)) : _Utils_Tuple2(
							_Utils_update(
								newModel,
								{
									bk: $elm$core$Maybe$Just(
										A2($author$project$Model$ConnectDialog, serverUrl, $author$project$Model$emptyConnectForm))
								}),
							$elm$core$Platform$Cmd$none);
					} else {
						return _Utils_Tuple2(
							_Utils_update(
								newModel,
								{
									bk: $elm$core$Maybe$Just(
										A2($author$project$Model$ConnectDialog, serverUrl, $author$project$Model$emptyConnectForm))
								}),
							$elm$core$Platform$Cmd$none);
					}
				}
			case 2:
				var result = msg.a;
				if (!result.$) {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{bk: $elm$core$Maybe$Nothing}),
						$author$project$Ports$getServers(0));
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, err),
						$elm$core$Platform$Cmd$none);
				}
			case 3:
				var result = msg.a;
				if (!result.$) {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{bk: $elm$core$Maybe$Nothing}),
						$author$project$Ports$getServers(0));
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, err),
						$elm$core$Platform$Cmd$none);
				}
			case 4:
				var result = msg.a;
				if (!result.$) {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{bk: $elm$core$Maybe$Nothing, aP: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$batch(
							_List_fromArray(
								[
									$author$project$Ports$getServers(0),
									$author$project$Ports$hasDefaultServer(0)
								])));
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								dN: $elm$core$Maybe$Just(err)
							}),
						$elm$core$Platform$Cmd$none);
				}
			case 5:
				var result = msg.a;
				if (!result.$) {
					var hasDefault = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{bG: hasDefault}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 6:
				return _Utils_Tuple2(
					model,
					$author$project$Ports$addDefaultServer(0));
			case 7:
				var result = msg.a;
				if (!result.$) {
					var server = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bk: $elm$core$Maybe$Nothing,
								bG: true,
								cJ: _Utils_ap(
									model.cJ,
									_List_fromArray(
										[server]))
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					var err = result.a;
					return _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, err),
						$elm$core$Platform$Cmd$none);
				}
			case 8:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$AddServerDialog($author$project$Model$emptyServerForm))
						}),
					$author$project$Ports$hasDefaultServer(0));
			case 9:
				var serverUrl = msg.a;
				var _v15 = A2($author$project$Model$getServerByUrl, serverUrl, model.cJ);
				if (!_v15.$) {
					var server = _v15.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								bb: $elm$core$Maybe$Nothing,
								bk: $elm$core$Maybe$Just(
									A2(
										$author$project$Model$EditServerDialog,
										serverUrl,
										{
											dN: $elm$core$Maybe$Nothing,
											ey: server.ey,
											b8: $elm$core$Maybe$Just(server.ey),
											e: false,
											fM: server.fM
										}))
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 10:
				var serverUrl = msg.a;
				var serverName = msg.b;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bb: $elm$core$Maybe$Nothing,
							bk: $elm$core$Maybe$Just(
								A2($author$project$Model$RemoveServerDialog, serverUrl, serverName))
						}),
					$elm$core$Platform$Cmd$none);
			case 11:
				var _v16 = model.bk;
				if ((!_v16.$) && (_v16.a.$ === 4)) {
					var _v17 = _v16.a;
					var serverUrl = _v17.a;
					var form = _v17.b;
					return form.c$ ? _Utils_Tuple2(
						_Utils_update(
							model,
							{bk: $elm$core$Maybe$Nothing}),
						$author$project$Ports$autoConnect(serverUrl)) : _Utils_Tuple2(
						_Utils_update(
							model,
							{bk: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{bk: $elm$core$Maybe$Nothing}),
						$elm$core$Platform$Cmd$none);
				}
			case 12:
				var name = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateServerForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{ey: name});
						}),
					$elm$core$Platform$Cmd$none);
			case 13:
				var url = msg.a;
				return _Utils_Tuple2(
					A2(
						$author$project$Update$Helpers$updateServerForm,
						model,
						function (form) {
							return _Utils_update(
								form,
								{fM: url});
						}),
					$elm$core$Platform$Cmd$none);
			case 14:
				var _v18 = model.bk;
				if ((!_v18.$) && (!_v18.a.$)) {
					var form = _v18.a.a;
					return ($elm$core$String$isEmpty(form.ey) || $elm$core$String$isEmpty(form.fM)) ? _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, 'Name and URL are required'),
						$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateServerForm,
							model,
							function (f) {
								return _Utils_update(
									f,
									{dN: $elm$core$Maybe$Nothing, e: true});
							}),
						$author$project$Ports$addServer(
							A2($author$project$Api$Encode$addServer, form.ey, form.fM)));
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 15:
				var oldUrl = msg.a;
				var _v19 = model.bk;
				if ((!_v19.$) && (_v19.a.$ === 1)) {
					var _v20 = _v19.a;
					var form = _v20.b;
					return ($elm$core$String$isEmpty(form.ey) || $elm$core$String$isEmpty(form.fM)) ? _Utils_Tuple2(
						A2($author$project$Update$Helpers$updateDialogError, model, 'Name and URL are required'),
						$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
						A2(
							$author$project$Update$Helpers$updateServerForm,
							model,
							function (f) {
								return _Utils_update(
									f,
									{dN: $elm$core$Maybe$Nothing, e: true});
							}),
						$author$project$Ports$updateServer(
							A3($author$project$Api$Encode$updateServer, oldUrl, form.ey, form.fM)));
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 16:
				var serverUrl = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bk: $elm$core$Maybe$Nothing}),
					$author$project$Ports$removeServer(serverUrl));
			case 17:
				var serverUrl = msg.a;
				var x = msg.b;
				var y = msg.c;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bb: $elm$core$Maybe$Just(
								{fh: serverUrl, gb: x, gc: y})
						}),
					$elm$core$Platform$Cmd$none);
			default:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bb: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$acceptInvitation = F2(
	function (serverUrl, invitationId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'invitationId',
					$elm$json$Json$Encode$string(invitationId))
				]));
	});
var $author$project$Ports$acceptInvitation = _Platform_outgoingPort('acceptInvitation', $elm$core$Basics$identity);
var $author$project$Update$SessionDetail$handleAcceptInvitation = F2(
	function (model, invitationId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$acceptInvitation(
					A2($author$project$Api$Encode$acceptInvitation, serverUrl, invitationId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$cancelSentInvitation = F2(
	function (serverUrl, invitationId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'invitationId',
					$elm$json$Json$Encode$string(invitationId))
				]));
	});
var $author$project$Ports$cancelSentInvitation = _Platform_outgoingPort('cancelSentInvitation', $elm$core$Basics$identity);
var $author$project$Update$SessionDetail$handleCancelSentInvitation = F2(
	function (model, invitationId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$cancelSentInvitation(
					A2($author$project$Api$Encode$cancelSentInvitation, serverUrl, invitationId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$SessionDetail$handleCloseSessionDetail = function (model) {
	var updatedServerData = function () {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return A3(
				$author$project$Model$updateServerData,
				serverUrl,
				function (sd) {
					return _Utils_update(
						sd,
						{bS: $elm$core$Maybe$Nothing});
				},
				model.aQ);
		} else {
			return model.aQ;
		}
	}();
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{aQ: updatedServerData, cK: $elm$core$Maybe$Nothing}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Api$Encode$declineInvitation = F2(
	function (serverUrl, invitationId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'invitationId',
					$elm$json$Json$Encode$string(invitationId))
				]));
	});
var $author$project$Ports$declineInvitation = _Platform_outgoingPort('declineInvitation', $elm$core$Basics$identity);
var $author$project$Update$SessionDetail$handleDeclineInvitation = F2(
	function (model, invitationId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$declineInvitation(
					A2($author$project$Api$Encode$declineInvitation, serverUrl, invitationId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$SessionDetail$handleGotInvitations = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var invitations = result.a;
			var fetchSessionCmds = $elm$core$Platform$Cmd$batch(
				A2(
					$elm$core$List$map,
					function (inv) {
						return $author$project$Ports$getSession(
							A2($author$project$Api$Encode$getSession, serverUrl, inv.fk));
					},
					invitations));
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{bL: invitations});
							},
							model.aQ)
					}),
				fetchSessionCmds);
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{bL: _List_Nil});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$SessionDetail$handleGotSentInvitations = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var invitations = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{cH: invitations});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{cH: _List_Nil});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$SessionDetail$handleGotUserProfiles = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var profiles = result.a;
			var updatedModel = _Utils_update(
				model,
				{
					aQ: A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{c7: profiles});
						},
						model.aQ)
				});
			var finalModel = function () {
				var _v1 = model.bk;
				if ((!_v1.$) && (_v1.a.$ === 14)) {
					var state = _v1.a.a;
					return _Utils_update(
						updatedModel,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$UsersListDialog(
									_Utils_update(
										state,
										{
											c8: A2(
												$elm$core$List$filter,
												function (u) {
													return !(!u.aT);
												},
												profiles)
										})))
						});
				} else {
					return updatedModel;
				}
			}();
			return _Utils_Tuple2(finalModel, $elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$SessionDetail$handleInvitationAccepted = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Nothing,
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{bL: _List_Nil});
							},
							model.aQ)
					}),
				$author$project$Ports$getSessions(serverUrl));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$SessionDetail$handleInvitationDeclined = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				model,
				$author$project$Ports$getInvitations(serverUrl));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Helpers$updateInviteForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 6)) {
			var form = _v0.a.a;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$InviteUserDialog(
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$SessionDetail$handleInviteResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{bk: $elm$core$Maybe$Nothing}),
				$author$project$Ports$getSentInvitations(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateInviteForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{
								dN: $elm$core$Maybe$Just(err),
								e: false
							});
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$InvitationsDialog = {$: 7};
var $author$project$Update$SessionDetail$handleOpenInvitationsDialog = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just($author$project$Model$InvitationsDialog),
					cV: false
				}),
			$elm$core$Platform$Cmd$batch(
				_List_fromArray(
					[
						$author$project$Ports$getInvitations(serverUrl),
						$author$project$Ports$getSentInvitations(serverUrl)
					])));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Model$emptyInviteForm = function (sessionId) {
	return {dN: $elm$core$Maybe$Nothing, cG: $elm$core$Maybe$Nothing, fk: sessionId, e: false};
};
var $author$project$Update$SessionDetail$handleOpenInviteDialog = function (model) {
	var _v0 = model.cK;
	if (!_v0.$) {
		var detail = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$InviteUserDialog(
							$author$project$Model$emptyInviteForm(detail.fk)))
				}),
			function () {
				var _v1 = model.aP;
				if (!_v1.$) {
					var serverUrl = _v1.a;
					return $author$project$Ports$getUserProfiles(serverUrl);
				} else {
					return $elm$core$Platform$Cmd$none;
				}
			}());
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$SessionDetail$handleSelectUserToInvite = F2(
	function (model, userId) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateInviteForm,
				model,
				function (f) {
					return _Utils_update(
						f,
						{
							cG: $elm$core$Maybe$Just(userId)
						});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$SessionDetail$handleSentInvitationCanceled = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				model,
				$author$project$Ports$getSentInvitations(serverUrl));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$inviteUser = _Platform_outgoingPort('inviteUser', $elm$core$Basics$identity);
var $author$project$Update$SessionDetail$handleSubmitInvite = function (model) {
	var _v0 = model.bk;
	if ((!_v0.$) && (_v0.a.$ === 6)) {
		var form = _v0.a.a;
		var _v1 = _Utils_Tuple2(model.aP, form.cG);
		if ((!_v1.a.$) && (!_v1.b.$)) {
			var serverUrl = _v1.a.a;
			var userId = _v1.b.a;
			return _Utils_Tuple2(
				A2(
					$author$project$Update$Helpers$updateInviteForm,
					model,
					function (f) {
						return _Utils_update(
							f,
							{dN: $elm$core$Maybe$Nothing, e: true});
					}),
				$author$project$Ports$inviteUser(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(form.fk)),
								_Utils_Tuple2(
								'userProfileId',
								$elm$json$Json$Encode$string(userId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$SessionDetail$handleTogglePlayersExpanded = function (model) {
	var _v0 = model.cK;
	if (!_v0.$) {
		var detail = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					cK: $elm$core$Maybe$Just(
						_Utils_update(
							detail,
							{eU: !detail.eU}))
				}),
			$elm$core$Platform$Cmd$none);
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$SessionDetail$handleViewInvitedSession = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Nothing,
						cf: $elm$core$Maybe$Just(sessionId)
					}),
				$author$project$Ports$getSession(
					A2($author$project$Api$Encode$getSession, serverUrl, sessionId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$checkHasStarsExe = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$checkHasStarsExe = _Platform_outgoingPort('checkHasStarsExe', $elm$core$Basics$identity);
var $author$project$Model$getCurrentServerData = function (model) {
	return A2(
		$elm$core$Maybe$withDefault,
		$author$project$Model$emptyServerData,
		A2(
			$elm$core$Maybe$map,
			function (url) {
				return A2($author$project$Model$getServerData, url, model.aQ);
			},
			model.aP));
};
var $author$project$Model$getCurrentUserId = function (model) {
	var _v0 = $author$project$Model$getCurrentServerData(model).an;
	if (_v0.$ === 2) {
		var info = _v0.a;
		return $elm$core$Maybe$Just(info.fO);
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$Session$isArchived = function (session) {
	return session.aT === 2;
};
var $author$project$Update$SessionDetail$handleViewSessionDetail = F2(
	function (model, sessionId) {
		var updatedServerData = function () {
			var _v3 = model.aP;
			if (!_v3.$) {
				var serverUrl = _v3.a;
				return A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						return _Utils_update(
							sd,
							{
								bS: $elm$core$Maybe$Just(sessionId)
							});
					},
					model.aQ);
			} else {
				return model.aQ;
			}
		}();
		var serverData = $author$project$Model$getCurrentServerData(model);
		var maybeSession = $elm$core$List$head(
			A2(
				$elm$core$List$filter,
				function (s) {
					return _Utils_eq(s.d9, sessionId);
				},
				serverData.cU));
		var isSessionStarted = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2($elm$core$Maybe$map, $author$project$Api$Session$isStarted, maybeSession));
		var isGlobalManager = function () {
			var _v2 = serverData.an;
			if (_v2.$ === 2) {
				var info = _v2.a;
				return info.ei;
			} else {
				return false;
			}
		}();
		var currentUserId = $author$project$Model$getCurrentUserId(model);
		var isManager = function () {
			var _v1 = _Utils_Tuple2(currentUserId, maybeSession);
			if ((!_v1.a.$) && (!_v1.b.$)) {
				var uid = _v1.a.a;
				var session = _v1.b.a;
				return A2($elm$core$List$member, uid, session.ep);
			} else {
				return false;
			}
		}();
		var canViewPlayerControl = isManager || isGlobalManager;
		var cmds = function () {
			var _v0 = _Utils_Tuple2(maybeSession, model.aP);
			if ((!_v0.a.$) && (!_v0.b.$)) {
				var session = _v0.a.a;
				var serverUrl = _v0.b.a;
				var turnCmds = $author$project$Api$Session$isStarted(session) ? _List_fromArray(
					[
						$author$project$Ports$getLatestTurn(
						A2($author$project$Api$Encode$getLatestTurn, serverUrl, sessionId)),
						$author$project$Ports$checkHasStarsExe(
						A2($author$project$Api$Encode$checkHasStarsExe, serverUrl, sessionId))
					]) : _List_Nil;
				var playerControlCmds = ($author$project$Api$Session$isStarted(session) && canViewPlayerControl) ? _List_fromArray(
					[
						$author$project$Ports$getPlayerControl(
						$elm$json$Json$Encode$object(
							_List_fromArray(
								[
									_Utils_Tuple2(
									'serverUrl',
									$elm$json$Json$Encode$string(serverUrl)),
									_Utils_Tuple2(
									'sessionId',
									$elm$json$Json$Encode$string(sessionId))
								]))),
						$author$project$Ports$getTurnFailure(
						A2($author$project$Api$Encode$getTurnFailure, serverUrl, sessionId))
					]) : _List_Nil;
				var fileAccessesCmds = ($author$project$Api$Session$isStarted(session) || $author$project$Api$Session$isArchived(session)) ? _List_fromArray(
					[
						$author$project$Ports$getFileAccesses(
						A2($author$project$Api$Encode$getFileAccesses, serverUrl, sessionId))
					]) : _List_Nil;
				var baseCmds = _List_fromArray(
					[
						$author$project$Ports$getSessionPlayerRace(
						A2($author$project$Api$Encode$getSessionPlayerRace, serverUrl, sessionId))
					]);
				return _Utils_ap(
					baseCmds,
					_Utils_ap(
						turnCmds,
						_Utils_ap(playerControlCmds, fileAccessesCmds)));
			} else {
				return _List_Nil;
			}
		}();
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					aQ: updatedServerData,
					cK: $elm$core$Maybe$Just(
						{dE: $elm$core$Maybe$Nothing, eU: !isSessionStarted, fk: sessionId, fo: false})
				}),
			$elm$core$Platform$Cmd$batch(cmds));
	});
var $author$project$Update$SessionDetail$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sessionId = msg.a;
				return A2($author$project$Update$SessionDetail$handleViewSessionDetail, model, sessionId);
			case 1:
				return $author$project$Update$SessionDetail$handleCloseSessionDetail(model);
			case 2:
				return $author$project$Update$SessionDetail$handleTogglePlayersExpanded(model);
			case 3:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleGotUserProfiles, model, serverUrl, result);
			case 4:
				return $author$project$Update$SessionDetail$handleOpenInviteDialog(model);
			case 5:
				var userId = msg.a;
				return A2($author$project$Update$SessionDetail$handleSelectUserToInvite, model, userId);
			case 6:
				return $author$project$Update$SessionDetail$handleSubmitInvite(model);
			case 7:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleInviteResult, model, serverUrl, result);
			case 8:
				return $author$project$Update$SessionDetail$handleOpenInvitationsDialog(model);
			case 9:
				var sessionId = msg.a;
				return A2($author$project$Update$SessionDetail$handleViewInvitedSession, model, sessionId);
			case 10:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleGotInvitations, model, serverUrl, result);
			case 11:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleGotSentInvitations, model, serverUrl, result);
			case 12:
				var invitationId = msg.a;
				return A2($author$project$Update$SessionDetail$handleAcceptInvitation, model, invitationId);
			case 13:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleInvitationAccepted, model, serverUrl, result);
			case 14:
				var invitationId = msg.a;
				return A2($author$project$Update$SessionDetail$handleDeclineInvitation, model, invitationId);
			case 15:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleInvitationDeclined, model, serverUrl, result);
			case 16:
				var invitationId = msg.a;
				return A2($author$project$Update$SessionDetail$handleCancelSentInvitation, model, invitationId);
			default:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$SessionDetail$handleSentInvitationCanceled, model, serverUrl, result);
		}
	});
var $author$project$Model$SessionBackupDialog = function (a) {
	return {$: 20, a: a};
};
var $author$project$Ports$archiveSession = _Platform_outgoingPort('archiveSession', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleArchiveSession = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$archiveSession(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$deleteSession = _Platform_outgoingPort('deleteSession', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleDeleteSession = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$deleteSession(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$downloadHistoricBackup = _Platform_outgoingPort('downloadHistoricBackup', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleDownloadHistoricBackup = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$downloadHistoricBackup(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$downloadSessionBackup = _Platform_outgoingPort('downloadSessionBackup', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleDownloadSessionBackup = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{bk: $elm$core$Maybe$Nothing}),
				$author$project$Ports$downloadSessionBackup(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$getSessionsIncludeArchived = _Platform_outgoingPort('getSessionsIncludeArchived', $elm$json$Json$Encode$string);
var $author$project$Update$Sessions$handleFetchArchivedSessions = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		return _Utils_Tuple2(
			model,
			$author$project$Ports$getSessionsIncludeArchived(serverUrl));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Sessions$handleGameStarted = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var _v1 = model.cK;
			if (!_v1.$) {
				var detail = _v1.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{cX: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$batch(
						_List_fromArray(
							[
								$author$project$Ports$getSessions(serverUrl),
								$author$project$Ports$getSession(
								A2($author$project$Api$Encode$getSession, serverUrl, detail.fk)),
								$author$project$Ports$getPlayerControl(
								$elm$json$Json$Encode$object(
									_List_fromArray(
										[
											_Utils_Tuple2(
											'serverUrl',
											$elm$json$Json$Encode$string(serverUrl)),
											_Utils_Tuple2(
											'sessionId',
											$elm$json$Json$Encode$string(detail.fk))
										])))
							])));
			} else {
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{cX: $elm$core$Maybe$Nothing}),
					$author$project$Ports$getSessions(serverUrl));
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err),
						cX: $elm$core$Maybe$Nothing
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleGotArchivedSessions = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var archivedSessions = result.a;
			var currentData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
			var existingIds = $elm$core$Set$fromList(
				A2(
					$elm$core$List$map,
					function ($) {
						return $.d9;
					},
					currentData.cU));
			var newArchivedSessions = A2(
				$elm$core$List$filter,
				function (s) {
					return !A2($elm$core$Set$member, s.d9, existingIds);
				},
				archivedSessions);
			var mergedSessions = _Utils_ap(
				A2(
					$elm$core$List$map,
					function (existing) {
						return A2(
							$elm$core$Maybe$withDefault,
							existing,
							$elm$core$List$head(
								A2(
									$elm$core$List$filter,
									function (s) {
										return _Utils_eq(s.d9, existing.d9);
									},
									archivedSessions)));
					},
					currentData.cU),
				newArchivedSessions);
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{a2: true, cU: mergedSessions});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $elm$time$Time$posixToMillis = function (_v0) {
	var millis = _v0;
	return millis;
};
var $author$project$Update$Sessions$handleGotFetchEndTime = F4(
	function (model, serverUrl, result, endTime) {
		if (!result.$) {
			var sessions = result.a;
			var sessionDetailStillExists = function () {
				var _v5 = model.cK;
				if (!_v5.$) {
					var detail = _v5.a;
					return A2(
						$elm$core$List$any,
						function (s) {
							return _Utils_eq(s.d9, detail.fk);
						},
						sessions);
				} else {
					return true;
				}
			}();
			var isUserInSession = F2(
				function (userId, session) {
					return A2($elm$core$List$member, userId, session.er) || A2($elm$core$List$member, userId, session.ep);
				});
			var isSelectedServer = _Utils_eq(
				model.aP,
				$elm$core$Maybe$Just(serverUrl));
			var endMs = $elm$time$Time$posixToMillis(endTime);
			var currentData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
			var fetchResult = function () {
				var _v4 = currentData.br;
				if (!_v4.$) {
					var startMs = _v4.a;
					return $elm$core$Maybe$Just(
						{
							dI: endMs - startMs,
							fj: $elm$core$List$length(sessions)
						});
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			var maybeUserId = function () {
				var _v3 = currentData.an;
				if (_v3.$ === 2) {
					var info = _v3.a;
					return $elm$core$Maybe$Just(info.fO);
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			var sessionsNeedingOrders = A2(
				$elm$core$List$filter,
				function (s) {
					return $author$project$Api$Session$isStarted(s) && (!A2($elm$core$Dict$member, s.d9, currentData.cO));
				},
				sessions);
			var ordersFetchCmds = A2(
				$elm$core$List$map,
				function (s) {
					return $author$project$Ports$getOrdersStatus(
						A2($author$project$Api$Encode$getOrdersStatus, serverUrl, s.d9));
				},
				sessionsNeedingOrders);
			var sessionsNeedingRules = A2(
				$elm$core$List$filter,
				function (s) {
					return s.fe && (!A2($elm$core$Dict$member, s.d9, currentData.cR));
				},
				sessions);
			var rulesFetchCmds = A2(
				$elm$core$List$map,
				function (s) {
					return $author$project$Ports$getRules(
						A2($author$project$Api$Encode$getRules, serverUrl, s.d9));
				},
				sessionsNeedingRules);
			var sessionsNeedingTurns = function () {
				if (!maybeUserId.$) {
					var userId = maybeUserId.a;
					return A2(
						$elm$core$List$filter,
						function (s) {
							return $author$project$Api$Session$isStarted(s) && (A2(isUserInSession, userId, s) && (!A2($elm$core$Dict$member, s.d9, currentData.cT)));
						},
						sessions);
				} else {
					return _List_Nil;
				}
			}();
			var turnsFetchCmds = A2(
				$elm$core$List$map,
				function (s) {
					return $author$project$Ports$getLatestTurn(
						A2($author$project$Api$Encode$getLatestTurn, serverUrl, s.d9));
				},
				sessionsNeedingTurns);
			var _v1 = (!isSelectedServer) ? _Utils_Tuple2(
				model.cK,
				A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						return _Utils_update(
							sd,
							{br: $elm$core$Maybe$Nothing, bs: false, bR: fetchResult, cU: sessions});
					},
					model.aQ)) : (sessionDetailStillExists ? _Utils_Tuple2(
				model.cK,
				A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						return _Utils_update(
							sd,
							{br: $elm$core$Maybe$Nothing, bs: false, bR: fetchResult, cU: sessions});
					},
					model.aQ)) : _Utils_Tuple2(
				$elm$core$Maybe$Nothing,
				A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						return _Utils_update(
							sd,
							{br: $elm$core$Maybe$Nothing, bs: false, bR: fetchResult, bS: $elm$core$Maybe$Nothing, cU: sessions});
					},
					model.aQ)));
			var updatedSessionDetail = _v1.a;
			var baseServerData = _v1.b;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{aQ: baseServerData, cK: updatedSessionDetail}),
				$elm$core$Platform$Cmd$batch(
					_Utils_ap(
						rulesFetchCmds,
						_Utils_ap(ordersFetchCmds, turnsFetchCmds))));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err),
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{br: $elm$core$Maybe$Nothing, bs: false});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleGotFetchStartTime = F3(
	function (model, serverUrl, startTime) {
		var startMs = $elm$time$Time$posixToMillis(startTime);
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					aQ: A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{
									br: $elm$core$Maybe$Just(startMs)
								});
						},
						model.aQ)
				}),
			$author$project$Ports$getSessions(serverUrl));
	});
var $author$project$Update$Sessions$handleGotFileAccesses = F4(
	function (model, serverUrl, sessionId, result) {
		if (!result.$) {
			var accesses = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (sd) {
								return _Utils_update(
									sd,
									{
										cL: A3($elm$core$Dict$insert, sessionId, accesses, sd.cL)
									});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleGotSession = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var session = result.a;
			var shouldOpenDetail = _Utils_eq(
				model.cf,
				$elm$core$Maybe$Just(session.d9)) && _Utils_eq(
				model.aP,
				$elm$core$Maybe$Just(serverUrl));
			var currentData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
			var sessionExists = A2(
				$elm$core$List$any,
				function (s) {
					return _Utils_eq(s.d9, session.d9);
				},
				currentData.cU);
			var updatedSessions = sessionExists ? A2(
				$elm$core$List$map,
				function (s) {
					return _Utils_eq(s.d9, session.d9) ? session : s;
				},
				currentData.cU) : A2($elm$core$List$cons, session, currentData.cU);
			var updatedModel = _Utils_update(
				model,
				{
					cf: shouldOpenDetail ? $elm$core$Maybe$Nothing : model.cf,
					aQ: A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{cU: updatedSessions});
						},
						model.aQ)
				});
			return shouldOpenDetail ? _Utils_Tuple2(
				_Utils_update(
					updatedModel,
					{
						cK: $elm$core$Maybe$Just(
							{
								dE: $elm$core$Maybe$Nothing,
								eU: !$author$project$Api$Session$isStarted(session),
								fk: session.d9,
								fo: false
							})
					}),
				$elm$core$Platform$Cmd$none) : _Utils_Tuple2(updatedModel, $elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{cf: $elm$core$Maybe$Nothing}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$GotFetchEndTime = F3(
	function (a, b, c) {
		return {$: 2, a: a, b: b, c: c};
	});
var $author$project$Update$Sessions$handleGotSessions = F3(
	function (model, serverUrl, result) {
		return _Utils_Tuple2(
			model,
			A2(
				$elm$core$Task$perform,
				A2($author$project$Update$Sessions$GotFetchEndTime, serverUrl, result),
				$elm$time$Time$now));
	});
var $author$project$Update$Sessions$handleHistoricBackupDownloaded = F2(
	function (model, result) {
		if (!result.$) {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$joinSession = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$joinSession = _Platform_outgoingPort('joinSession', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleJoinSession = F2(
	function (model, sessionId) {
		return _Utils_Tuple2(
			model,
			function () {
				var _v0 = model.aP;
				if (!_v0.$) {
					var serverUrl = _v0.a;
					return $author$project$Ports$joinSession(
						A2($author$project$Api$Encode$joinSession, serverUrl, sessionId));
				} else {
					return $elm$core$Platform$Cmd$none;
				}
			}());
	});
var $author$project$Update$Sessions$handleMemberPromoted = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var _v1 = model.cK;
			if (!_v1.$) {
				var detail = _v1.a;
				return _Utils_Tuple2(
					model,
					$author$project$Ports$getSession(
						A2($author$project$Api$Encode$getSession, serverUrl, detail.fk)));
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleOpenCreateSessionDialog = function (model) {
	return _Utils_Tuple2(
		_Utils_update(
			model,
			{
				bk: $elm$core$Maybe$Just(
					$author$project$Model$CreateSessionDialog(
						{dN: $elm$core$Maybe$Nothing, ej: true, ey: '', e: false}))
			}),
		$elm$core$Platform$Cmd$none);
};
var $author$project$Update$Sessions$handlePlayerReadyResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var _v1 = model.cK;
			if (!_v1.$) {
				var detail = _v1.a;
				return _Utils_Tuple2(
					model,
					$author$project$Ports$getSession(
						A2($author$project$Api$Encode$getSession, serverUrl, detail.fk)));
			} else {
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			}
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$promoteMember = _Platform_outgoingPort('promoteMember', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handlePromoteMember = F3(
	function (model, sessionId, memberId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$promoteMember(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId)),
								_Utils_Tuple2(
								'memberId',
								$elm$json$Json$Encode$string(memberId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Ports$quitSession = _Platform_outgoingPort('quitSession', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleQuitSession = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$quitSession(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$GotFetchStartTime = F2(
	function (a, b) {
		return {$: 1, a: a, b: b};
	});
var $author$project$Update$Sessions$handleRefreshSessions = function (model) {
	var _v0 = model.aP;
	if (!_v0.$) {
		var serverUrl = _v0.a;
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{
					aQ: A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{bs: true});
						},
						model.aQ)
				}),
			A2(
				$elm$core$Task$perform,
				$author$project$Update$Sessions$GotFetchStartTime(serverUrl),
				$elm$time$Time$now));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Sessions$handleSessionArchived = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				model,
				$author$project$Ports$getSessions(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSessionBackupDownloaded = F2(
	function (model, result) {
		if (!result.$) {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSessionCreated = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{bk: $elm$core$Maybe$Nothing}),
				$author$project$Ports$getSessions(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				A2($author$project$Update$Helpers$updateDialogError, model, err),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSessionDeleted = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var maybeSessionId = A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.fk;
				},
				model.cK);
			var cleanedServerData = function () {
				if (!maybeSessionId.$) {
					var sessionId = maybeSessionId.a;
					return A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{
									cR: A2($elm$core$Dict$remove, sessionId, sd.cR),
									cT: A2($elm$core$Dict$remove, sessionId, sd.cT)
								});
						},
						model.aQ);
				} else {
					return model.aQ;
				}
			}();
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{aQ: cleanedServerData, cK: $elm$core$Maybe$Nothing}),
				$author$project$Ports$getSessions(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSessionJoined = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			return _Utils_Tuple2(
				model,
				$author$project$Ports$getSessions(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSessionQuitResult = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var maybeSessionId = A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.fk;
				},
				model.cK);
			var cleanedServerData = function () {
				if (!maybeSessionId.$) {
					var sessionId = maybeSessionId.a;
					return A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							return _Utils_update(
								sd,
								{
									cR: A2($elm$core$Dict$remove, sessionId, sd.cR),
									cT: A2($elm$core$Dict$remove, sessionId, sd.cT)
								});
						},
						model.aQ);
				} else {
					return model.aQ;
				}
			}();
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{aQ: cleanedServerData, cK: $elm$core$Maybe$Nothing}),
				$author$project$Ports$getSessions(serverUrl));
		} else {
			var err = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(err)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSessionsUpdated = F2(
	function (model, serverUrl) {
		return _Utils_Tuple2(
			model,
			$author$project$Ports$getSessions(serverUrl));
	});
var $author$project$Ports$setPlayerReady = _Platform_outgoingPort('setPlayerReady', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleSetPlayerReady = F3(
	function (model, sessionId, ready) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$setPlayerReady(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId)),
								_Utils_Tuple2(
								'ready',
								$elm$json$Json$Encode$bool(ready))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Sessions$handleSetSessionFilter = F2(
	function (model, filter) {
		return _Utils_Tuple2(
			_Utils_update(
				model,
				{cM: filter}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Ports$startGame = _Platform_outgoingPort('startGame', $elm$core$Basics$identity);
var $author$project$Update$Sessions$handleStartGame = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						cX: $elm$core$Maybe$Just(sessionId)
					}),
				$author$project$Ports$startGame(
					$elm$json$Json$Encode$object(
						_List_fromArray(
							[
								_Utils_Tuple2(
								'serverUrl',
								$elm$json$Json$Encode$string(serverUrl)),
								_Utils_Tuple2(
								'sessionId',
								$elm$json$Json$Encode$string(sessionId))
							]))));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$createSession = F3(
	function (serverUrl, name, isPublic) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'name',
					$elm$json$Json$Encode$string(name)),
					_Utils_Tuple2(
					'isPublic',
					$elm$json$Json$Encode$bool(isPublic))
				]));
	});
var $author$project$Ports$createSession = _Platform_outgoingPort('createSession', $elm$core$Basics$identity);
var $author$project$Update$Helpers$updateCreateSessionForm = F2(
	function (model, updater) {
		var _v0 = model.bk;
		if ((!_v0.$) && (_v0.a.$ === 5)) {
			var form = _v0.a.a;
			return _Utils_update(
				model,
				{
					bk: $elm$core$Maybe$Just(
						$author$project$Model$CreateSessionDialog(
							updater(form)))
				});
		} else {
			return model;
		}
	});
var $author$project$Update$Sessions$handleSubmitCreateSession = function (model) {
	var _v0 = _Utils_Tuple2(model.bk, model.aP);
	if (((!_v0.a.$) && (_v0.a.a.$ === 5)) && (!_v0.b.$)) {
		var form = _v0.a.a.a;
		var serverUrl = _v0.b.a;
		return $elm$core$String$isEmpty(form.ey) ? _Utils_Tuple2(
			A2($author$project$Update$Helpers$updateDialogError, model, 'Session name is required'),
			$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateCreateSessionForm,
				model,
				function (f) {
					return _Utils_update(
						f,
						{dN: $elm$core$Maybe$Nothing, e: true});
				}),
			$author$project$Ports$createSession(
				A3($author$project$Api$Encode$createSession, serverUrl, form.ey, form.ej)));
	} else {
		return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
	}
};
var $author$project$Update$Sessions$handleUpdateCreateSessionName = F2(
	function (model, name) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateCreateSessionForm,
				model,
				function (form) {
					return _Utils_update(
						form,
						{ey: name});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Sessions$handleUpdateCreateSessionPublic = F2(
	function (model, isPublic) {
		return _Utils_Tuple2(
			A2(
				$author$project$Update$Helpers$updateCreateSessionForm,
				model,
				function (form) {
					return _Utils_update(
						form,
						{ej: isPublic});
				}),
			$elm$core$Platform$Cmd$none);
	});
var $author$project$Update$Sessions$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleGotSessions, model, serverUrl, result);
			case 1:
				var serverUrl = msg.a;
				var time = msg.b;
				return A3($author$project$Update$Sessions$handleGotFetchStartTime, model, serverUrl, time);
			case 2:
				var serverUrl = msg.a;
				var result = msg.b;
				var time = msg.c;
				return A4($author$project$Update$Sessions$handleGotFetchEndTime, model, serverUrl, result, time);
			case 3:
				var filter = msg.a;
				return A2($author$project$Update$Sessions$handleSetSessionFilter, model, filter);
			case 4:
				return $author$project$Update$Sessions$handleRefreshSessions(model);
			case 5:
				return $author$project$Update$Sessions$handleFetchArchivedSessions(model);
			case 6:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleGotArchivedSessions, model, serverUrl, result);
			case 7:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleGotSession, model, serverUrl, result);
			case 8:
				return $author$project$Update$Sessions$handleOpenCreateSessionDialog(model);
			case 9:
				var name = msg.a;
				return A2($author$project$Update$Sessions$handleUpdateCreateSessionName, model, name);
			case 10:
				var isPublic = msg.a;
				return A2($author$project$Update$Sessions$handleUpdateCreateSessionPublic, model, isPublic);
			case 11:
				return $author$project$Update$Sessions$handleSubmitCreateSession(model);
			case 12:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleSessionCreated, model, serverUrl, result);
			case 13:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleJoinSession, model, sessionId);
			case 14:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleSessionJoined, model, serverUrl, result);
			case 15:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleDeleteSession, model, sessionId);
			case 16:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleSessionDeleted, model, serverUrl, result);
			case 17:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleQuitSession, model, sessionId);
			case 18:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleSessionQuitResult, model, serverUrl, result);
			case 19:
				var sessionId = msg.a;
				var memberId = msg.b;
				return A3($author$project$Update$Sessions$handlePromoteMember, model, sessionId, memberId);
			case 20:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleMemberPromoted, model, serverUrl, result);
			case 21:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleArchiveSession, model, sessionId);
			case 22:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleSessionArchived, model, serverUrl, result);
			case 23:
				var sessionId = msg.a;
				var ready = msg.b;
				return A3($author$project$Update$Sessions$handleSetPlayerReady, model, sessionId, ready);
			case 24:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handlePlayerReadyResult, model, serverUrl, result);
			case 25:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleStartGame, model, sessionId);
			case 26:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$Sessions$handleGameStarted, model, serverUrl, result);
			case 27:
				var serverUrl = msg.a;
				return A2($author$project$Update$Sessions$handleSessionsUpdated, model, serverUrl);
			case 28:
				var sessionId = msg.a;
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$SessionBackupDialog(sessionId))
						}),
					$elm$core$Platform$Cmd$none);
			case 31:
				var serverUrl = msg.a;
				var sessionId = msg.b;
				var result = msg.c;
				return A4($author$project$Update$Sessions$handleGotFileAccesses, model, serverUrl, sessionId, result);
			case 29:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleDownloadSessionBackup, model, sessionId);
			case 30:
				var result = msg.b;
				return A2($author$project$Update$Sessions$handleSessionBackupDownloaded, model, result);
			case 32:
				var sessionId = msg.a;
				return A2($author$project$Update$Sessions$handleDownloadHistoricBackup, model, sessionId);
			default:
				var result = msg.b;
				return A2($author$project$Update$Sessions$handleHistoricBackupDownloaded, model, result);
		}
	});
var $author$project$Model$SettingsDialog = {$: 13};
var $author$project$Ports$checkNtvdmSupport = _Platform_outgoingPort(
	'checkNtvdmSupport',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Ports$checkWineInstall = _Platform_outgoingPort(
	'checkWineInstall',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Ports$selectServersDir = _Platform_outgoingPort(
	'selectServersDir',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Ports$selectWinePrefixesDir = _Platform_outgoingPort(
	'selectWinePrefixesDir',
	function ($) {
		return $elm$json$Json$Encode$null;
	});
var $author$project$Ports$setAutoDownloadStars = _Platform_outgoingPort('setAutoDownloadStars', $elm$json$Json$Encode$bool);
var $author$project$Ports$setUseWine = _Platform_outgoingPort('setUseWine', $elm$json$Json$Encode$bool);
var $author$project$Update$Settings$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{
							bk: $elm$core$Maybe$Just($author$project$Model$SettingsDialog)
						}),
					$author$project$Ports$getAppSettings(0));
			case 1:
				return _Utils_Tuple2(
					model,
					$author$project$Ports$selectServersDir(0));
			case 2:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 3:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 4:
				var enabled = msg.a;
				return _Utils_Tuple2(
					model,
					$author$project$Ports$setAutoDownloadStars(enabled));
			case 5:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 6:
				var enabled = msg.a;
				return _Utils_Tuple2(
					model,
					$author$project$Ports$setUseWine(enabled));
			case 7:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings),
								de: $elm$core$Maybe$Nothing
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 8:
				return _Utils_Tuple2(
					model,
					$author$project$Ports$selectWinePrefixesDir(0));
			case 9:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 10:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{dd: true, de: $elm$core$Maybe$Nothing}),
					$author$project$Ports$checkWineInstall(0));
			case 11:
				var result = msg.a;
				if (!result.$) {
					var checkResult = result.a;
					var updatedSettings = A2(
						$elm$core$Maybe$map,
						function (s) {
							return _Utils_update(
								s,
								{fR: checkResult.fQ});
						},
						model.a1);
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: updatedSettings,
								dd: false,
								de: $elm$core$Maybe$Just(checkResult.bU)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					var errMsg = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								dd: false,
								de: $elm$core$Maybe$Just('Check failed: ' + errMsg)
							}),
						$elm$core$Platform$Cmd$none);
				}
			case 12:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{b1: true}),
					$author$project$Ports$checkNtvdmSupport(0));
			default:
				var result = msg.a;
				if (!result.$) {
					var checkResult = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								b1: false,
								b2: $elm$core$Maybe$Just(checkResult)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					var errMsg = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								b1: false,
								b2: $elm$core$Maybe$Just(
									{dl: false, d5: $elm$core$Maybe$Nothing, ef: false, bU: 'Check failed: ' + errMsg})
							}),
						$elm$core$Platform$Cmd$none);
				}
		}
	});
var $author$project$Update$TurnFiles$handleGotHasStarsExe = F2(
	function (model, result) {
		if (!result.$) {
			var serverUrl = result.a.fh;
			var sessionId = result.a.fk;
			var hasStarsExe = result.a.d3;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						aQ: A3(
							$author$project$Model$updateServerData,
							serverUrl,
							function (data) {
								return _Utils_update(
									data,
									{
										cN: A3($elm$core$Dict$insert, sessionId, hasStarsExe, data.cN)
									});
							},
							model.aQ)
					}),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$Helpers$storeSessionTurn = F4(
	function (serverUrl, sessionId, maybeTurnFiles, model) {
		return _Utils_update(
			model,
			{
				aQ: A3(
					$author$project$Model$updateServerData,
					serverUrl,
					function (sd) {
						var currentTurns = A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Dict$empty,
							A2($elm$core$Dict$get, sessionId, sd.cT));
						var newTurns = function () {
							if (!maybeTurnFiles.$) {
								var turnFiles = maybeTurnFiles.a;
								return A3($elm$core$Dict$insert, turnFiles.df, turnFiles, currentTurns);
							} else {
								return currentTurns;
							}
						}();
						return _Utils_update(
							sd,
							{
								cT: A3($elm$core$Dict$insert, sessionId, newTurns, sd.cT)
							});
					},
					model.aQ)
			});
	});
var $author$project$Update$TurnFiles$handleGotLatestTurn = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var turnFiles = result.a;
			return _Utils_Tuple2(
				A4(
					$author$project$Update$Helpers$storeSessionTurn,
					serverUrl,
					turnFiles.fk,
					$elm$core$Maybe$Just(turnFiles),
					model),
				$elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$TurnFilesDialog = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$TurnFiles$handleGotOrdersStatus = F3(
	function (model, serverUrl, result) {
		if (!result.$) {
			var ordersStatus = result.a;
			var updatedModel = _Utils_update(
				model,
				{
					aQ: A3(
						$author$project$Model$updateServerData,
						serverUrl,
						function (sd) {
							var existingYears = A2(
								$elm$core$Maybe$withDefault,
								$elm$core$Dict$empty,
								A2($elm$core$Dict$get, ordersStatus.fk, sd.cO));
							var updatedYears = A3($elm$core$Dict$insert, ordersStatus.eR, ordersStatus, existingYears);
							return _Utils_update(
								sd,
								{
									cO: A3($elm$core$Dict$insert, ordersStatus.fk, updatedYears, sd.cO)
								});
						},
						model.aQ)
				});
			var isSelectedServer = _Utils_eq(
				model.aP,
				$elm$core$Maybe$Just(serverUrl));
			var finalModel = function () {
				var _v1 = _Utils_Tuple2(model.bk, isSelectedServer);
				if (((!_v1.a.$) && (_v1.a.a.$ === 12)) && _v1.b) {
					var form = _v1.a.a.a;
					return (_Utils_eq(form.fk, ordersStatus.fk) && _Utils_eq(form.df, ordersStatus.eR)) ? _Utils_update(
						updatedModel,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$TurnFilesDialog(
									_Utils_update(
										form,
										{
											b6: $elm$core$Maybe$Just(ordersStatus)
										})))
						}) : updatedModel;
				} else {
					return updatedModel;
				}
			}();
			return _Utils_Tuple2(finalModel, $elm$core$Platform$Cmd$none);
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$TurnFiles$handleGotTurnFiles = F3(
	function (model, serverUrl, result) {
		var isSelectedServer = _Utils_eq(
			model.aP,
			$elm$core$Maybe$Just(serverUrl));
		var cachedModel = function () {
			if (!result.$) {
				var turnFiles = result.a;
				return A4(
					$author$project$Update$Helpers$storeSessionTurn,
					serverUrl,
					turnFiles.fk,
					$elm$core$Maybe$Just(turnFiles),
					model);
			} else {
				return model;
			}
		}();
		var _v0 = _Utils_Tuple2(model.bk, isSelectedServer);
		if (((!_v0.a.$) && (_v0.a.a.$ === 12)) && _v0.b) {
			var form = _v0.a.a.a;
			if (!result.$) {
				var turnFiles = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						cachedModel,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$TurnFilesDialog(
									_Utils_update(
										form,
										{
											dN: $elm$core$Maybe$Nothing,
											R: false,
											c6: $elm$core$Maybe$Just(turnFiles)
										})))
						}),
					$elm$core$Platform$Cmd$none);
			} else {
				var err = result.a;
				return _Utils_Tuple2(
					_Utils_update(
						cachedModel,
						{
							bk: $elm$core$Maybe$Just(
								$author$project$Model$TurnFilesDialog(
									_Utils_update(
										form,
										{
											dN: $elm$core$Maybe$Just(err),
											R: false
										})))
						}),
					$elm$core$Platform$Cmd$none);
			}
		} else {
			return _Utils_Tuple2(cachedModel, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$launchStars = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$launchStars = _Platform_outgoingPort('launchStars', $elm$core$Basics$identity);
var $author$project$Update$TurnFiles$handleLaunchStars = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$launchStars(
					A2($author$project$Api$Encode$launchStars, serverUrl, sessionId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$TurnFiles$handleLaunchStarsResult = F2(
	function (model, result) {
		if (!result.$) {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		} else {
			var errMsg = result.a;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						dN: $elm$core$Maybe$Just(errMsg)
					}),
				$elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Api$Encode$openGameDir = F2(
	function (serverUrl, sessionId) {
		return $elm$json$Json$Encode$object(
			_List_fromArray(
				[
					_Utils_Tuple2(
					'serverUrl',
					$elm$json$Json$Encode$string(serverUrl)),
					_Utils_Tuple2(
					'sessionId',
					$elm$json$Json$Encode$string(sessionId))
				]));
	});
var $author$project$Ports$openGameDir = _Platform_outgoingPort('openGameDir', $elm$core$Basics$identity);
var $author$project$Update$TurnFiles$handleOpenGameDir = F2(
	function (model, sessionId) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			return _Utils_Tuple2(
				model,
				$author$project$Ports$openGameDir(
					A2($author$project$Api$Encode$openGameDir, serverUrl, sessionId)));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Model$emptyTurnFilesForm = F5(
	function (sessionId, year, raceName, playerNumber, isLatest) {
		return {dN: $elm$core$Maybe$Nothing, bM: isLatest, R: true, b6: $elm$core$Maybe$Nothing, aw: playerNumber, ax: raceName, fk: sessionId, c6: $elm$core$Maybe$Nothing, df: year};
	});
var $author$project$Update$TurnFiles$handleOpenTurnFilesDialog = F4(
	function (model, sessionId, year, isLatestYear) {
		var _v0 = model.aP;
		if (!_v0.$) {
			var serverUrl = _v0.a;
			var serverData = A2($author$project$Model$getServerData, serverUrl, model.aQ);
			var raceName = A2(
				$elm$core$Maybe$withDefault,
				'Player',
				A2(
					$elm$core$Maybe$map,
					function ($) {
						return $.eA;
					},
					A2($elm$core$Dict$get, sessionId, serverData.cQ)));
			var currentUserId = function () {
				var _v7 = serverData.an;
				if (_v7.$ === 2) {
					var info = _v7.a;
					return $elm$core$Maybe$Just(info.fO);
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			var playerNumber = function () {
				var _v3 = $elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (s) {
							return _Utils_eq(s.d9, sessionId);
						},
						serverData.cU));
				if (!_v3.$) {
					var session = _v3.a;
					if (!currentUserId.$) {
						var userId = currentUserId.a;
						return A2(
							$elm$core$Maybe$withDefault,
							1,
							A2(
								$elm$core$Maybe$map,
								function (_v6) {
									var idx = _v6.a;
									return idx + 1;
								},
								$elm$core$List$head(
									A2(
										$elm$core$List$filter,
										function (_v5) {
											var p = _v5.b;
											return _Utils_eq(p.fP, userId);
										},
										A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, session.eT)))));
					} else {
						return 1;
					}
				} else {
					return 1;
				}
			}();
			var cachedTurnFiles = A2(
				$elm$core$Maybe$andThen,
				$elm$core$Dict$get(year),
				A2($elm$core$Dict$get, sessionId, serverData.cT));
			var turnCmd = function () {
				if (!cachedTurnFiles.$) {
					return $elm$core$Platform$Cmd$none;
				} else {
					return $author$project$Ports$getTurn(
						A4($author$project$Api$Encode$getTurn, serverUrl, sessionId, year, isLatestYear));
				}
			}();
			var cachedOrdersStatus = A2(
				$elm$core$Maybe$andThen,
				$elm$core$Dict$get(year),
				A2($elm$core$Dict$get, sessionId, serverData.cO));
			var form = function () {
				if (!cachedTurnFiles.$) {
					var turnFiles = cachedTurnFiles.a;
					return {
						dN: $elm$core$Maybe$Nothing,
						bM: isLatestYear,
						R: false,
						b6: cachedOrdersStatus,
						aw: playerNumber,
						ax: raceName,
						fk: sessionId,
						c6: $elm$core$Maybe$Just(turnFiles),
						df: year
					};
				} else {
					var emptyForm = A5($author$project$Model$emptyTurnFilesForm, sessionId, year, raceName, playerNumber, isLatestYear);
					return _Utils_update(
						emptyForm,
						{b6: cachedOrdersStatus});
				}
			}();
			var ordersCmd = (isLatestYear && _Utils_eq(cachedOrdersStatus, $elm$core$Maybe$Nothing)) ? $author$project$Ports$getOrdersStatus(
				A2($author$project$Api$Encode$getOrdersStatus, serverUrl, sessionId)) : $elm$core$Platform$Cmd$none;
			return _Utils_Tuple2(
				_Utils_update(
					model,
					{
						bk: $elm$core$Maybe$Just(
							$author$project$Model$TurnFilesDialog(form))
					}),
				$elm$core$Platform$Cmd$batch(
					_List_fromArray(
						[turnCmd, ordersCmd])));
		} else {
			return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
		}
	});
var $author$project$Update$TurnFiles$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				var sessionId = msg.a;
				var year = msg.b;
				var isLatestYear = msg.c;
				return A4($author$project$Update$TurnFiles$handleOpenTurnFilesDialog, model, sessionId, year, isLatestYear);
			case 1:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$TurnFiles$handleGotTurnFiles, model, serverUrl, result);
			case 2:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$TurnFiles$handleGotLatestTurn, model, serverUrl, result);
			case 3:
				var sessionId = msg.a;
				return A2($author$project$Update$TurnFiles$handleOpenGameDir, model, sessionId);
			case 4:
				var sessionId = msg.a;
				return A2($author$project$Update$TurnFiles$handleLaunchStars, model, sessionId);
			case 5:
				var result = msg.a;
				return A2($author$project$Update$TurnFiles$handleLaunchStarsResult, model, result);
			case 6:
				var result = msg.a;
				return A2($author$project$Update$TurnFiles$handleGotHasStarsExe, model, result);
			default:
				var serverUrl = msg.a;
				var result = msg.b;
				return A3($author$project$Update$TurnFiles$handleGotOrdersStatus, model, serverUrl, result);
		}
	});
var $elm$core$Basics$min = F2(
	function (x, y) {
		return (_Utils_cmp(x, y) < 0) ? x : y;
	});
var $author$project$Ports$setEnableBrowserStars = _Platform_outgoingPort('setEnableBrowserStars', $elm$json$Json$Encode$bool);
var $author$project$Ports$setZoomLevel = _Platform_outgoingPort('setZoomLevel', $elm$json$Json$Encode$int);
var $author$project$Update$UI$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{dN: $elm$core$Maybe$Nothing}),
					$elm$core$Platform$Cmd$none);
			case 1:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{bb: $elm$core$Maybe$Nothing, bk: $elm$core$Maybe$Nothing, cV: false}),
					$elm$core$Platform$Cmd$none);
			case 2:
				var currentLevel = A2(
					$elm$core$Maybe$withDefault,
					100,
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.gd;
						},
						model.a1));
				var newLevel = A2($elm$core$Basics$min, 200, currentLevel + 10);
				return _Utils_Tuple2(
					model,
					$author$project$Ports$setZoomLevel(newLevel));
			case 3:
				var currentLevel = A2(
					$elm$core$Maybe$withDefault,
					100,
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.gd;
						},
						model.a1));
				var newLevel = A2($elm$core$Basics$max, 50, currentLevel - 10);
				return _Utils_Tuple2(
					model,
					$author$project$Ports$setZoomLevel(newLevel));
			case 4:
				return _Utils_Tuple2(
					model,
					$author$project$Ports$setZoomLevel(100));
			case 5:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
			case 6:
				var enabled = msg.a;
				return enabled ? _Utils_Tuple2(
					_Utils_update(
						model,
						{ba: true}),
					$elm$core$Platform$Cmd$none) : _Utils_Tuple2(
					model,
					$author$project$Ports$setEnableBrowserStars(false));
			case 7:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{ba: false}),
					$author$project$Ports$setEnableBrowserStars(true));
			case 8:
				return _Utils_Tuple2(
					_Utils_update(
						model,
						{ba: false}),
					$elm$core$Platform$Cmd$none);
			default:
				var result = msg.a;
				if (!result.$) {
					var settings = result.a;
					return _Utils_Tuple2(
						_Utils_update(
							model,
							{
								a1: $elm$core$Maybe$Just(settings)
							}),
						$elm$core$Platform$Cmd$none);
				} else {
					return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
				}
		}
	});
var $author$project$Update$update = F2(
	function (msg, model) {
		switch (msg.$) {
			case 0:
				return _Utils_Tuple2(model, $elm$core$Platform$Cmd$none);
			case 1:
				var subMsg = msg.a;
				var _v1 = A2($author$project$Update$UI$update, subMsg, model);
				var newModel = _v1.a;
				var cmd = _v1.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$UIMsg, cmd));
			case 2:
				var subMsg = msg.a;
				var _v2 = A2($author$project$Update$MapViewer$update, subMsg, model);
				var newModel = _v2.a;
				var cmd = _v2.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$MapViewerMsg, cmd));
			case 3:
				var subMsg = msg.a;
				var _v3 = A2($author$project$Update$Settings$update, subMsg, model);
				var newModel = _v3.a;
				var cmd = _v3.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$SettingsMsg, cmd));
			case 4:
				var subMsg = msg.a;
				var _v4 = A2($author$project$Update$DragDrop$update, subMsg, model);
				var newModel = _v4.a;
				var cmd = _v4.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$DragDropMsg, cmd));
			case 5:
				var subMsg = msg.a;
				var _v5 = A2($author$project$Update$Auth$update, subMsg, model);
				var newModel = _v5.a;
				var cmd = _v5.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$AuthMsg, cmd));
			case 6:
				var subMsg = msg.a;
				var _v6 = A2($author$project$Update$Server$update, subMsg, model);
				var newModel = _v6.a;
				var cmd = _v6.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$ServerMsg, cmd));
			case 7:
				var subMsg = msg.a;
				var _v7 = A2($author$project$Update$Notifications$update, subMsg, model);
				var newModel = _v7.a;
				var cmd = _v7.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$NotificationsMsg, cmd));
			case 8:
				var subMsg = msg.a;
				var _v8 = A2($author$project$Update$TurnFiles$update, subMsg, model);
				var newModel = _v8.a;
				var cmd = _v8.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$TurnFilesMsg, cmd));
			case 9:
				var subMsg = msg.a;
				var _v9 = A2($author$project$Update$Races$update, subMsg, model);
				var newModel = _v9.a;
				var cmd = _v9.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$RacesMsg, cmd));
			case 10:
				var subMsg = msg.a;
				var _v10 = A2($author$project$Update$Rules$update, subMsg, model);
				var newModel = _v10.a;
				var cmd = _v10.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$RulesMsg, cmd));
			case 12:
				var subMsg = msg.a;
				var _v11 = A2($author$project$Update$Sessions$update, subMsg, model);
				var newModel = _v11.a;
				var cmd = _v11.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$SessionsMsg, cmd));
			case 13:
				var subMsg = msg.a;
				var _v12 = A2($author$project$Update$SessionDetail$update, subMsg, model);
				var newModel = _v12.a;
				var cmd = _v12.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$SessionDetailMsg, cmd));
			case 11:
				var subMsg = msg.a;
				var _v13 = A2($author$project$Update$RaceBuilder$update, subMsg, model);
				var newModel = _v13.a;
				var cmd = _v13.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$RaceBuilderMsg, cmd));
			default:
				var subMsg = msg.a;
				var _v14 = A2($author$project$Update$Admin$update, subMsg, model);
				var newModel = _v14.a;
				var cmd = _v14.b;
				return _Utils_Tuple2(
					newModel,
					A2($elm$core$Platform$Cmd$map, $author$project$Msg$AdminMsg, cmd));
		}
	});
var $elm$html$Html$Attributes$stringProperty = F2(
	function (key, string) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$string(string));
	});
var $elm$html$Html$Attributes$class = $elm$html$Html$Attributes$stringProperty('className');
var $elm$html$Html$Attributes$classList = function (classes) {
	return $elm$html$Html$Attributes$class(
		A2(
			$elm$core$String$join,
			' ',
			A2(
				$elm$core$List$map,
				$elm$core$Tuple$first,
				A2($elm$core$List$filter, $elm$core$Tuple$second, classes))));
};
var $elm$html$Html$div = _VirtualDom_node('div');
var $author$project$Update$Auth$Disconnect = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Server$HideContextMenu = {$: 18};
var $author$project$Update$Server$OpenEditServerDialog = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Server$OpenRemoveServerDialog = F2(
	function (a, b) {
		return {$: 10, a: a, b: b};
	});
var $elm$virtual_dom$VirtualDom$attribute = F2(
	function (key, value) {
		return A2(
			_VirtualDom_attribute,
			_VirtualDom_noOnOrFormAction(key),
			_VirtualDom_noJavaScriptOrHtmlUri(value));
	});
var $elm$html$Html$Attributes$attribute = $elm$virtual_dom$VirtualDom$attribute;
var $elm$core$String$fromFloat = _String_fromNumber;
var $elm$virtual_dom$VirtualDom$Normal = function (a) {
	return {$: 0, a: a};
};
var $elm$virtual_dom$VirtualDom$on = _VirtualDom_on;
var $elm$html$Html$Events$on = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$Normal(decoder));
	});
var $elm$html$Html$Events$onClick = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'click',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$virtual_dom$VirtualDom$style = _VirtualDom_style;
var $elm$html$Html$Attributes$style = $elm$virtual_dom$VirtualDom$style;
var $elm$virtual_dom$VirtualDom$text = _VirtualDom_text;
var $elm$html$Html$text = $elm$virtual_dom$VirtualDom$text;
var $author$project$View$Menus$viewContextMenu = F2(
	function (maybeMenu, serverData) {
		if (maybeMenu.$ === 1) {
			return $elm$html$Html$text('');
		} else {
			var menu = maybeMenu.a;
			var isServerConnected = A2($author$project$Model$isConnected, menu.fh, serverData);
			return A2(
				$elm$html$Html$div,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('context-menu-backdrop'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$HideContextMenu))
							]),
						_List_Nil),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('context-menu'),
								A2(
								$elm$html$Html$Attributes$style,
								'left',
								$elm$core$String$fromFloat(menu.gb) + 'px'),
								A2(
								$elm$html$Html$Attributes$style,
								'top',
								$elm$core$String$fromFloat(menu.gc) + 'px')
							]),
						_Utils_ap(
							_List_fromArray(
								[
									isServerConnected ? A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('context-menu__item is-disabled'),
											A2($elm$html$Html$Attributes$attribute, 'title', 'Disconnect before editing')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Edit Server')
										])) : A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('context-menu__item'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$ServerMsg(
												$author$project$Update$Server$OpenEditServerDialog(menu.fh)))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Edit Server')
										]))
								]),
							_Utils_ap(
								isServerConnected ? _List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('context-menu__separator')
											]),
										_List_Nil),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('context-menu__item'),
												$elm$html$Html$Events$onClick(
												$author$project$Msg$AuthMsg(
													$author$project$Update$Auth$Disconnect(menu.fh)))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('Disconnect')
											]))
									]) : _List_Nil,
								isServerConnected ? _List_Nil : _List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('context-menu__separator')
											]),
										_List_Nil),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('context-menu__item is-danger'),
												$elm$html$Html$Events$onClick(
												$author$project$Msg$ServerMsg(
													A2($author$project$Update$Server$OpenRemoveServerDialog, menu.fh, '')))
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('Remove Server')
											]))
									]))))
					]));
		}
	});
var $author$project$Update$Server$CloseDialog = {$: 11};
var $author$project$View$Helpers$onMouseDownTarget = F2(
	function (targetClass, msg) {
		return A2(
			$elm$html$Html$Events$on,
			'mousedown',
			A2(
				$elm$json$Json$Decode$andThen,
				function (className) {
					return A2($elm$core$String$contains, targetClass, className) ? $elm$json$Json$Decode$succeed(msg) : $elm$json$Json$Decode$fail('not target');
				},
				A2(
					$elm$json$Json$Decode$field,
					'target',
					A2($elm$json$Json$Decode$field, 'className', $elm$json$Json$Decode$string))));
	});
var $author$project$Update$Admin$SelectBotLevel = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$Admin$SelectBotRace = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Admin$SubmitAddBot = {$: 3};
var $author$project$Api$BotLevel$Easy = 1;
var $author$project$Api$BotLevel$Expert = 4;
var $author$project$Api$BotLevel$Random = 0;
var $author$project$Api$BotLevel$Tough = 3;
var $author$project$Api$BotLevel$allLevels = _List_fromArray(
	[0, 1, 2, 3, 4]);
var $author$project$Api$BotRace$Automitrons = 3;
var $author$project$Api$BotRace$Cybertrons = 5;
var $author$project$Api$BotRace$Macintis = 6;
var $author$project$Api$BotRace$Robotoids = 1;
var $author$project$Api$BotRace$Rototills = 4;
var $author$project$Api$BotRace$Turindrones = 2;
var $author$project$Api$BotRace$allRaces = _List_fromArray(
	[0, 1, 2, 3, 4, 5, 6]);
var $elm$html$Html$button = _VirtualDom_node('button');
var $elm$html$Html$Attributes$boolProperty = F2(
	function (key, bool) {
		return A2(
			_VirtualDom_property,
			key,
			$elm$json$Json$Encode$bool(bool));
	});
var $elm$html$Html$Attributes$disabled = $elm$html$Html$Attributes$boolProperty('disabled');
var $author$project$Api$BotLevel$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		case 4:
			return $elm$core$Maybe$Just(4);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $author$project$Api$BotRace$fromInt = function (n) {
	switch (n) {
		case 0:
			return $elm$core$Maybe$Just(0);
		case 1:
			return $elm$core$Maybe$Just(1);
		case 2:
			return $elm$core$Maybe$Just(2);
		case 3:
			return $elm$core$Maybe$Just(3);
		case 4:
			return $elm$core$Maybe$Just(4);
		case 5:
			return $elm$core$Maybe$Just(5);
		case 6:
			return $elm$core$Maybe$Just(6);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $elm$html$Html$h2 = _VirtualDom_node('h2');
var $elm$html$Html$label = _VirtualDom_node('label');
var $elm$html$Html$Events$alwaysStop = function (x) {
	return _Utils_Tuple2(x, true);
};
var $elm$virtual_dom$VirtualDom$MayStopPropagation = function (a) {
	return {$: 1, a: a};
};
var $elm$html$Html$Events$stopPropagationOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayStopPropagation(decoder));
	});
var $elm$html$Html$Events$targetValue = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'value']),
	$elm$json$Json$Decode$string);
var $elm$html$Html$Events$onInput = function (tagger) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'input',
		A2(
			$elm$json$Json$Decode$map,
			$elm$html$Html$Events$alwaysStop,
			A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetValue)));
};
var $elm$html$Html$select = _VirtualDom_node('select');
var $elm$html$Html$option = _VirtualDom_node('option');
var $elm$html$Html$Attributes$selected = $elm$html$Html$Attributes$boolProperty('selected');
var $author$project$Api$BotLevel$toString = function (level) {
	switch (level) {
		case 0:
			return 'Random';
		case 1:
			return 'Easy';
		case 2:
			return 'Standard';
		case 3:
			return 'Tough';
		default:
			return 'Expert';
	}
};
var $elm$html$Html$Attributes$value = $elm$html$Html$Attributes$stringProperty('value');
var $author$project$View$Dialog$Bots$viewBotLevelOption = F2(
	function (selectedLevel, level) {
		return A2(
			$elm$html$Html$option,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$value(
					$elm$core$String$fromInt(
						$author$project$Api$BotLevel$toInt(level))),
					$elm$html$Html$Attributes$selected(
					_Utils_eq(selectedLevel, level))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					$author$project$Api$BotLevel$toString(level))
				]));
	});
var $author$project$Api$BotRace$toString = function (race) {
	switch (race) {
		case 0:
			return 'Random';
		case 1:
			return 'Robotoids';
		case 2:
			return 'Turindrones';
		case 3:
			return 'Automitrons';
		case 4:
			return 'Rototills';
		case 5:
			return 'Cybertrons';
		default:
			return 'Macintis';
	}
};
var $author$project$View$Dialog$Bots$viewBotRaceOption = F2(
	function (selectedRace, race) {
		return A2(
			$elm$html$Html$option,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$value(
					$elm$core$String$fromInt(
						$author$project$Api$BotRace$toInt(race))),
					$elm$html$Html$Attributes$selected(
					_Utils_eq(selectedRace, race))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					$author$project$Api$BotRace$toString(race))
				]));
	});
var $author$project$View$Helpers$viewFormError = function (maybeError) {
	if (maybeError.$ === 1) {
		return $elm$html$Html$text('');
	} else {
		var error = maybeError.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('connect-dialog__error')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(error)
				]));
	}
};
var $author$project$View$Dialog$Bots$viewAddBotDialog = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('add-bot-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Add Bot Player')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('x')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						$author$project$View$Helpers$viewFormError(form.dN),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-group')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$label,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-label')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Bot Race')
									])),
								A2(
								$elm$html$Html$select,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-select'),
										$elm$html$Html$Events$onInput(
										function (s) {
											var _v0 = A2(
												$elm$core$Maybe$andThen,
												$author$project$Api$BotRace$fromInt,
												$elm$core$String$toInt(s));
											if (!_v0.$) {
												var race = _v0.a;
												return $author$project$Msg$AdminMsg(
													$author$project$Update$Admin$SelectBotRace(race));
											} else {
												return $author$project$Msg$AdminMsg(
													$author$project$Update$Admin$SelectBotRace(0));
											}
										})
									]),
								A2(
									$elm$core$List$map,
									$author$project$View$Dialog$Bots$viewBotRaceOption(form.cC),
									$author$project$Api$BotRace$allRaces))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-group')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$label,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-label')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Difficulty')
									])),
								A2(
								$elm$html$Html$select,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-select'),
										$elm$html$Html$Events$onInput(
										function (s) {
											var _v1 = A2(
												$elm$core$Maybe$andThen,
												$author$project$Api$BotLevel$fromInt,
												$elm$core$String$toInt(s));
											if (!_v1.$) {
												var level = _v1.a;
												return $author$project$Msg$AdminMsg(
													$author$project$Update$Admin$SelectBotLevel(level));
											} else {
												return $author$project$Msg$AdminMsg(
													$author$project$Update$Admin$SelectBotLevel(2));
											}
										})
									]),
								A2(
									$elm$core$List$map,
									$author$project$View$Dialog$Bots$viewBotLevelOption(form.cB),
									$author$project$Api$BotLevel$allLevels))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-primary'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('btn-loading', form.e)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$SubmitAddBot)),
								$elm$html$Html$Attributes$disabled(form.e)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Add Bot')
							]))
					]))
			]));
};
var $author$project$Update$Server$AddDefaultServer = {$: 6};
var $author$project$Update$Server$SubmitAddServer = {$: 14};
var $author$project$Update$Server$UpdateServerFormName = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$Server$UpdateServerFormUrl = function (a) {
	return {$: 13, a: a};
};
var $elm$html$Html$input = _VirtualDom_node('input');
var $elm$html$Html$p = _VirtualDom_node('p');
var $elm$html$Html$Attributes$placeholder = $elm$html$Html$Attributes$stringProperty('placeholder');
var $elm$html$Html$Attributes$type_ = $elm$html$Html$Attributes$stringProperty('type');
var $author$project$View$Dialog$Server$viewAddServerDialog = F2(
	function (hasDefaultServer, form) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Add Server')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							$author$project$View$Helpers$viewFormError(form.dN),
							(!hasDefaultServer) ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__info')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dialog__info-content')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$p,
											_List_Nil,
											_List_fromArray(
												[
													$elm$html$Html$text('The official free Neper server is not configured.')
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('btn btn-primary btn-sm'),
													$elm$html$Html$Events$onClick(
													$author$project$Msg$ServerMsg($author$project$Update$Server$AddDefaultServer))
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Add Neper Server')
												]))
										]))
								])) : $elm$html$Html$text(''),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Server Name')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('text'),
											$elm$html$Html$Attributes$placeholder('My Server'),
											$elm$html$Html$Attributes$value(form.ey),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$UpdateServerFormName))
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Server URL')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('url'),
											$elm$html$Html$Attributes$placeholder('https://neper.example.com'),
											$elm$html$Html$Attributes$value(form.fM),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$UpdateServerFormUrl))
										]),
									_List_Nil)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-primary'),
									$elm$html$Html$Attributes$classList(
									_List_fromArray(
										[
											_Utils_Tuple2('btn-loading', form.e)
										])),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$SubmitAddServer)),
									$elm$html$Html$Attributes$disabled(form.e)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Add Server')
								]))
						]))
				]));
	});
var $author$project$Update$Admin$CancelChangeApikey = {$: 35};
var $elm$html$Html$h3 = _VirtualDom_node('h3');
var $author$project$View$Dialog$ApiKey$viewChangeApikeyComplete = function (newApikey) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('change-apikey-dialog__result')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('change-apikey-dialog__result-icon')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('\u2713')
					])),
				A2(
				$elm$html$Html$h3,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('change-apikey-dialog__result-title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('API Key Changed Successfully')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('change-apikey-dialog__result-warning')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Please save this key. The server will not show it again:')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('change-apikey-dialog__result-key')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(newApikey)
					])),
				A2(
				$elm$html$Html$p,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('change-apikey-dialog__result-note')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Your stored credentials have been updated automatically.')
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn--primary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelChangeApikey))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Done')
					]))
			]));
};
var $author$project$View$Dialog$ApiKey$viewChangingApikey = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('change-apikey-dialog__loading')
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('spinner')
				]),
			_List_Nil),
			$elm$html$Html$text('Changing your API key...')
		]));
var $author$project$Update$Admin$SubmitChangeApikey = {$: 36};
var $elm$html$Html$br = _VirtualDom_node('br');
var $author$project$View$Dialog$ApiKey$viewConfirmChangeApikey = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('confirm-dialog')
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('confirm-dialog__icon is-warning')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('!')
				])),
			A2(
			$elm$html$Html$h3,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('confirm-dialog__title')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Change Your API Key?')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('confirm-dialog__message')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('This will generate a new API key and invalidate your current one.'),
					A2($elm$html$Html$br, _List_Nil, _List_Nil),
					$elm$html$Html$text('You will need to update any other applications using your API key.')
				])),
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('confirm-dialog__actions')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('btn btn--secondary'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelChangeApikey))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Cancel')
						])),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('btn btn--warning'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$AdminMsg($author$project$Update$Admin$SubmitChangeApikey))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Change API Key')
						]))
				]))
		]));
var $author$project$View$Dialog$ApiKey$viewChangeApikeyDialog = function (state) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dialog change-apikey-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Change API Key')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelChangeApikey))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('\u00D7')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						function () {
						switch (state.$) {
							case 0:
								return $author$project$View$Dialog$ApiKey$viewConfirmChangeApikey;
							case 1:
								return $author$project$View$Dialog$ApiKey$viewChangingApikey;
							default:
								var newApikey = state.a;
								return $author$project$View$Dialog$ApiKey$viewChangeApikeyComplete(newApikey);
						}
					}()
					]))
			]));
};
var $author$project$Update$Auth$SubmitConnect = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$Auth$SwitchToRegister = {$: 0};
var $author$project$Update$Auth$UpdateConnectPassword = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$Auth$UpdateConnectUsername = function (a) {
	return {$: 2, a: a};
};
var $author$project$View$Dialog$Auth$viewConnectDialog = F2(
	function (serverUrl, form) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Connect to Server')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('connect-dialog__tabs')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('connect-dialog__tab is-active')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Login')
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('connect-dialog__tab'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$AuthMsg($author$project$Update$Auth$SwitchToRegister))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Register')
										]))
								])),
							$author$project$View$Helpers$viewFormError(form.dN),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Username')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('text'),
											$elm$html$Html$Attributes$placeholder('Your nickname'),
											$elm$html$Html$Attributes$value(form.aX),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$AuthMsg, $author$project$Update$Auth$UpdateConnectUsername))
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('API Key')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('password'),
											$elm$html$Html$Attributes$placeholder('Your API key'),
											$elm$html$Html$Attributes$value(form.eP),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$AuthMsg, $author$project$Update$Auth$UpdateConnectPassword))
										]),
									_List_Nil)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-primary'),
									$elm$html$Html$Attributes$classList(
									_List_fromArray(
										[
											_Utils_Tuple2('btn-loading', form.e)
										])),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AuthMsg(
										$author$project$Update$Auth$SubmitConnect(serverUrl))),
									$elm$html$Html$Attributes$disabled(form.e)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Connect')
								]))
						]))
				]));
	});
var $author$project$Update$Sessions$SubmitCreateSession = {$: 11};
var $author$project$Update$Sessions$UpdateCreateSessionName = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Sessions$UpdateCreateSessionPublic = function (a) {
	return {$: 10, a: a};
};
var $elm$html$Html$Attributes$checked = $elm$html$Html$Attributes$boolProperty('checked');
var $elm$html$Html$span = _VirtualDom_node('span');
var $author$project$View$Dialog$Session$viewCreateSessionDialog = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_Nil,
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Create Session')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('x')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						$author$project$View$Helpers$viewFormError(form.dN),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-group')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$label,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-label')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Session Name')
									])),
								A2(
								$elm$html$Html$input,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-input'),
										$elm$html$Html$Attributes$type_('text'),
										$elm$html$Html$Attributes$placeholder('My Game Session'),
										$elm$html$Html$Attributes$value(form.ey),
										$elm$html$Html$Events$onInput(
										A2($elm$core$Basics$composeL, $author$project$Msg$SessionsMsg, $author$project$Update$Sessions$UpdateCreateSessionName))
									]),
								_List_Nil)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-group')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-checkbox'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$SessionsMsg(
											$author$project$Update$Sessions$UpdateCreateSessionPublic(!form.ej)))
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$input,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$type_('checkbox'),
												$elm$html$Html$Attributes$checked(form.ej)
											]),
										_List_Nil),
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('form-checkbox__label')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('Public session')
											]))
									])),
								A2(
								$elm$html$Html$p,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-help')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Public sessions can be joined by anyone. Private sessions require an invitation.')
									]))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-primary'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('btn-loading', form.e)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionsMsg($author$project$Update$Sessions$SubmitCreateSession)),
								$elm$html$Html$Attributes$disabled(form.e)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Create Session')
							]))
					]))
			]));
};
var $author$project$Update$Admin$OpenUsersListDialog = {$: 7};
var $author$project$Update$Admin$SubmitCreateUser = {$: 12};
var $author$project$Update$Admin$UpdateCreateUserEmail = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Admin$UpdateCreateUserNickname = function (a) {
	return {$: 10, a: a};
};
var $author$project$View$Dialog$Users$viewCreateUserForm = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_Nil,
		_List_fromArray(
			[
				$author$project$View$Helpers$viewFormError(form.dN),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('form-group')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$label,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-label')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Nickname')
							])),
						A2(
						$elm$html$Html$input,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-input'),
								$elm$html$Html$Attributes$type_('text'),
								$elm$html$Html$Attributes$placeholder('User\'s nickname'),
								$elm$html$Html$Attributes$value(form.b$),
								$elm$html$Html$Events$onInput(
								A2($elm$core$Basics$composeL, $author$project$Msg$AdminMsg, $author$project$Update$Admin$UpdateCreateUserNickname))
							]),
						_List_Nil)
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('form-group')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$label,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-label')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Email')
							])),
						A2(
						$elm$html$Html$input,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-input'),
								$elm$html$Html$Attributes$type_('email'),
								$elm$html$Html$Attributes$placeholder('user@example.com'),
								$elm$html$Html$Attributes$value(form.dK),
								$elm$html$Html$Events$onInput(
								A2($elm$core$Basics$composeL, $author$project$Msg$AdminMsg, $author$project$Update$Admin$UpdateCreateUserEmail))
							]),
						_List_Nil)
					]))
			]));
};
var $author$project$View$Dialog$Users$viewCreateUserSuccess = function (user) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('create-user-dialog__success')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('create-user-dialog__success-icon')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('\u2713')
					])),
				A2(
				$elm$html$Html$h3,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('create-user-dialog__success-title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('User Created')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('create-user-dialog__user-info')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('create-user-dialog__field')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('create-user-dialog__label')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Nickname:')
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('create-user-dialog__value')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(user.b$)
									]))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('create-user-dialog__field')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('create-user-dialog__label')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Email:')
									])),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('create-user-dialog__value')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(user.dK)
									]))
							]))
					])),
				A2(
				$elm$html$Html$p,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('create-user-dialog__note')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Use the \"Reset API Key\" button in the users list to generate an API key for this user.')
					]))
			]));
};
var $author$project$View$Dialog$Users$viewCreateUserDialog = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('create-user-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Create User')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('\u00D7')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						function () {
						var _v0 = form.bd;
						if (!_v0.$) {
							var user = _v0.a;
							return $author$project$View$Dialog$Users$viewCreateUserSuccess(user);
						} else {
							return $author$project$View$Dialog$Users$viewCreateUserForm(form);
						}
					}()
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer')
					]),
				_List_fromArray(
					[
						function () {
						var _v1 = form.bd;
						if (!_v1.$) {
							return A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn--primary'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg($author$project$Update$Admin$OpenUsersListDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Back to Users')
									]));
						} else {
							return A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn--secondary'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Cancel')
									]));
						}
					}(),
						function () {
						var _v2 = form.bd;
						if (!_v2.$) {
							return $elm$html$Html$text('');
						} else {
							return A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn--primary'),
										$elm$html$Html$Attributes$disabled(form.e),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg($author$project$Update$Admin$SubmitCreateUser))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(
										form.e ? 'Creating...' : 'Create User')
									]));
						}
					}()
					]))
			]));
};
var $author$project$Update$Server$SubmitEditServer = function (a) {
	return {$: 15, a: a};
};
var $author$project$View$Dialog$Server$viewEditServerDialog = F2(
	function (serverUrl, form) {
		var isRenaming = function () {
			var _v0 = form.b8;
			if (!_v0.$) {
				var originalName = _v0.a;
				return !_Utils_eq(form.ey, originalName);
			} else {
				return false;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Edit Server')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							$author$project$View$Helpers$viewFormError(form.dN),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Server Name')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('text'),
											$elm$html$Html$Attributes$value(form.ey),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$UpdateServerFormName))
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Server URL')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('url'),
											$elm$html$Html$Attributes$value(form.fM),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$ServerMsg, $author$project$Update$Server$UpdateServerFormUrl))
										]),
									_List_Nil)
								])),
							isRenaming ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__warning')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dialog__warning-icon')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('⚠')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dialog__warning-text')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('You are renaming this server. Please close any Stars! games for this server before proceeding. The server\'s game directory will be renamed.')
										]))
								])) : $elm$html$Html$text('')
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-primary'),
									$elm$html$Html$Attributes$classList(
									_List_fromArray(
										[
											_Utils_Tuple2('btn-loading', form.e)
										])),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg(
										$author$project$Update$Server$SubmitEditServer(serverUrl))),
									$elm$html$Html$Attributes$disabled(form.e)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Save Changes')
								]))
						]))
				]));
	});
var $elm$core$List$isEmpty = function (xs) {
	if (!xs.b) {
		return true;
	} else {
		return false;
	}
};
var $author$project$Update$SessionDetail$AcceptInvitation = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$SessionDetail$DeclineInvitation = function (a) {
	return {$: 14, a: a};
};
var $author$project$Update$SessionDetail$ViewInvitedSession = function (a) {
	return {$: 9, a: a};
};
var $author$project$View$Dialog$Users$viewReceivedInvitationCard = function (invitation) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('invitation-card')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('invitation-card__info')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('invitation-card__session')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(invitation.fl)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('invitation-card__inviter')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Invited by ' + invitation.ee)
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('invitation-card__actions')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionDetailMsg(
									$author$project$Update$SessionDetail$ViewInvitedSession(invitation.fk)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('View')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionDetailMsg(
									$author$project$Update$SessionDetail$DeclineInvitation(invitation.d9)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Decline')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--primary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionDetailMsg(
									$author$project$Update$SessionDetail$AcceptInvitation(invitation.d9)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Accept')
							]))
					]))
			]));
};
var $author$project$Update$SessionDetail$CancelSentInvitation = function (a) {
	return {$: 16, a: a};
};
var $author$project$View$Dialog$Users$viewSentInvitationCard = function (invitation) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('invitation-card invitation-card--sent')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('invitation-card__info')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('invitation-card__session')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(invitation.fl)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('invitation-card__invitee')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Sent to ' + invitation.ec)
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('invitation-card__actions')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionDetailMsg(
									$author$project$Update$SessionDetail$ViewInvitedSession(invitation.fk)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('View')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionDetailMsg(
									$author$project$Update$SessionDetail$CancelSentInvitation(invitation.d9)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							]))
					]))
			]));
};
var $author$project$View$Dialog$Users$viewInvitationsDialog = F2(
	function (receivedInvitations, sentInvitations) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Invitations')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('invitations-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('invitations-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Received')
										])),
									$elm$core$List$isEmpty(receivedInvitations) ? A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('invitations-dialog__empty')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('No pending invitations')
										])) : A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('invitations-dialog__list')
										]),
									A2($elm$core$List$map, $author$project$View$Dialog$Users$viewReceivedInvitationCard, receivedInvitations))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('invitations-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('invitations-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Sent')
										])),
									$elm$core$List$isEmpty(sentInvitations) ? A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('invitations-dialog__empty')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('No sent invitations')
										])) : A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('invitations-dialog__list')
										]),
									A2($elm$core$List$map, $author$project$View$Dialog$Users$viewSentInvitationCard, sentInvitations))
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Close')
								]))
						]))
				]));
	});
var $author$project$Update$SessionDetail$SubmitInvite = {$: 6};
var $author$project$Update$SessionDetail$SelectUserToInvite = function (a) {
	return {$: 5, a: a};
};
var $author$project$View$Dialog$Users$viewUserOption = F2(
	function (selectedUserId, user) {
		var isSelected = _Utils_eq(
			selectedUserId,
			$elm$core$Maybe$Just(user.d9));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('invite-dialog__user'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('is-selected', isSelected)
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$SessionDetailMsg(
						$author$project$Update$SessionDetail$SelectUserToInvite(user.d9)))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('invite-dialog__user-name')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(user.b$)
						])),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('invite-dialog__user-email')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(user.dK)
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewInviteUserDialog = F2(
	function (form, userProfiles) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Invite User')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							$author$project$View$Helpers$viewFormError(form.dN),
							$elm$core$List$isEmpty(userProfiles) ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('invite-dialog__loading')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Loading users...')
								])) : A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('invite-dialog__users')
								]),
							A2(
								$elm$core$List$map,
								$author$project$View$Dialog$Users$viewUserOption(form.cG),
								userProfiles))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary'),
									$elm$html$Html$Attributes$disabled(
									_Utils_eq(form.cG, $elm$core$Maybe$Nothing) || form.e),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$SessionDetailMsg($author$project$Update$SessionDetail$SubmitInvite))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									form.e ? 'Inviting...' : 'Send Invite')
								]))
						]))
				]));
	});
var $author$project$Update$MapViewer$ToggleMapFullscreen = {$: 15};
var $elm$html$Html$Attributes$alt = $elm$html$Html$Attributes$stringProperty('alt');
var $elm$html$Html$Attributes$id = $elm$html$Html$Attributes$stringProperty('id');
var $elm$html$Html$img = _VirtualDom_node('img');
var $elm$virtual_dom$VirtualDom$node = function (tag) {
	return _VirtualDom_node(
		_VirtualDom_noScript(tag));
};
var $elm$html$Html$node = $elm$virtual_dom$VirtualDom$node;
var $elm$html$Html$Attributes$src = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'src',
		_VirtualDom_noJavaScriptOrHtmlUri(url));
};
var $elm$html$Html$Attributes$title = $elm$html$Html$Attributes$stringProperty('title');
var $author$project$View$Dialog$MapViewer$viewPlaceholder = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__placeholder')
			]),
		_List_fromArray(
			[
				function () {
				if (form.bx) {
					return $elm$html$Html$text('Generating SVG map...');
				} else {
					if (form.by) {
						return $elm$html$Html$text('Generating animated GIF (this may take a moment)...');
					} else {
						var _v0 = form.b4.b9;
						if (!_v0) {
							return $elm$html$Html$text('Click \"Generate Map\" to create the map');
						} else {
							return $elm$html$Html$text('Click \"Generate Animated Map\" to create the animation');
						}
					}
				}
			}()
			]));
};
var $author$project$View$Dialog$MapViewer$wrapSvgInHtml = function (svg) {
	return '<!DOCTYPE html>\n<html>\n<head>\n<style>\nhtml, body {\n    margin: 0;\n    padding: 0;\n    width: 100%;\n    height: 100%;\n    background: #1a1a2e;\n}\nbody {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 100%;\n}\nsvg {\n    max-width: 100%;\n    max-height: 100%;\n}\n</style>\n</head>\n<body>\n' + (svg + '\n</body>\n</html>');
};
var $author$project$View$Dialog$MapViewer$viewMapContent = function (form) {
	var _v0 = _Utils_Tuple2(form.bw, form.bv);
	if (!_v0.a.$) {
		var svg = _v0.a.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('map-viewer-dialog__svg-container')
				]),
			_List_fromArray(
				[
					A3(
					$elm$html$Html$node,
					'iframe',
					_List_fromArray(
						[
							$elm$html$Html$Attributes$id('map-viewer-frame'),
							A2(
							$elm$html$Html$Attributes$attribute,
							'srcdoc',
							$author$project$View$Dialog$MapViewer$wrapSvgInHtml(svg)),
							$elm$html$Html$Attributes$class('map-viewer-dialog__svg-frame')
						]),
					_List_Nil),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('map-viewer-dialog__fullscreen-btn'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleMapFullscreen)),
							$elm$html$Html$Attributes$title('View fullscreen')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('⛶')
						]))
				]));
	} else {
		if (!_v0.b.$) {
			var _v1 = _v0.a;
			var gifB64 = _v0.b.a;
			return A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__gif-container')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$img,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$src('data:image/gif;base64,' + gifB64),
								$elm$html$Html$Attributes$class('map-viewer-dialog__gif-image'),
								$elm$html$Html$Attributes$alt('Animated game map')
							]),
						_List_Nil)
					]));
		} else {
			var _v2 = _v0.a;
			var _v3 = _v0.b;
			return $author$project$View$Dialog$MapViewer$viewPlaceholder(form);
		}
	}
};
var $author$project$View$Dialog$MapViewer$viewMapDisplay = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__display')
			]),
		_List_fromArray(
			[
				function () {
				var _v0 = form.dN;
				if (!_v0.$) {
					var err = _v0.a;
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__error')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(err)
							]));
				} else {
					return $elm$html$Html$text('');
				}
			}(),
				$author$project$View$Dialog$MapViewer$viewMapContent(form)
			]));
};
var $author$project$Update$MapViewer$ToggleShowFleets = {$: 5};
var $author$project$Update$MapViewer$ToggleShowLegend = {$: 9};
var $author$project$Update$MapViewer$ToggleShowMines = {$: 7};
var $author$project$Update$MapViewer$ToggleShowNames = {$: 4};
var $author$project$Update$MapViewer$ToggleShowScannerCoverage = {$: 10};
var $author$project$Update$MapViewer$ToggleShowWormholes = {$: 8};
var $author$project$View$Dialog$MapViewer$viewCheckbox = F3(
	function (labelText, isChecked, msg) {
		return A2(
			$elm$html$Html$label,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('map-viewer-dialog__checkbox')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$type_('checkbox'),
							$elm$html$Html$Attributes$checked(isChecked),
							$elm$html$Html$Events$onClick(msg)
						]),
					_List_Nil),
					$elm$html$Html$text(labelText)
				]));
	});
var $author$project$Update$MapViewer$UpdateShowFleetPaths = function (a) {
	return {$: 6, a: a};
};
var $elm$html$Html$Attributes$max = $elm$html$Html$Attributes$stringProperty('max');
var $elm$html$Html$Attributes$min = $elm$html$Html$Attributes$stringProperty('min');
var $author$project$View$Dialog$MapViewer$viewFleetPathsInput = function (years) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__fleet-paths')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Fleet paths (years):')
					])),
				A2(
				$elm$html$Html$input,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$type_('number'),
						$elm$html$Html$Attributes$value(
						$elm$core$String$fromInt(years)),
						$elm$html$Html$Events$onInput(
						A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$UpdateShowFleetPaths)),
						$elm$html$Html$Attributes$min('0'),
						$elm$html$Html$Attributes$max('10'),
						$elm$html$Html$Attributes$placeholder('0 = off')
					]),
				_List_Nil)
			]));
};
var $author$project$View$Dialog$MapViewer$viewDisplayOptions = function (options) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__display-options')
			]),
		_List_fromArray(
			[
				A3(
				$author$project$View$Dialog$MapViewer$viewCheckbox,
				'Show planet names',
				options.fr,
				$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleShowNames)),
				A3(
				$author$project$View$Dialog$MapViewer$viewCheckbox,
				'Show fleets',
				options.fn,
				$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleShowFleets)),
				$author$project$View$Dialog$MapViewer$viewFleetPathsInput(options.fm),
				A3(
				$author$project$View$Dialog$MapViewer$viewCheckbox,
				'Show minefields',
				options.fq,
				$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleShowMines)),
				A3(
				$author$project$View$Dialog$MapViewer$viewCheckbox,
				'Show wormholes',
				options.ft,
				$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleShowWormholes)),
				A3(
				$author$project$View$Dialog$MapViewer$viewCheckbox,
				'Show legend',
				options.fp,
				$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleShowLegend)),
				A3(
				$author$project$View$Dialog$MapViewer$viewCheckbox,
				'Show scanner coverage',
				options.fs,
				$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$ToggleShowScannerCoverage))
			]));
};
var $author$project$Update$MapViewer$SelectMapFormat = function (a) {
	return {$: 16, a: a};
};
var $elm$html$Html$Attributes$name = $elm$html$Html$Attributes$stringProperty('name');
var $author$project$Update$MapViewer$UpdateGifDelay = function (a) {
	return {$: 17, a: a};
};
var $elm$html$Html$Attributes$step = function (n) {
	return A2($elm$html$Html$Attributes$stringProperty, 'step', n);
};
var $author$project$View$Dialog$MapViewer$viewGifDelayInput = function (delay) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__gif-delay')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_Nil,
				_List_fromArray(
					[
						$elm$html$Html$text('Frame delay (ms):')
					])),
				A2(
				$elm$html$Html$input,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$type_('number'),
						$elm$html$Html$Attributes$value(
						$elm$core$String$fromInt(delay)),
						$elm$html$Html$Events$onInput(
						A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$UpdateGifDelay)),
						$elm$html$Html$Attributes$min('100'),
						$elm$html$Html$Attributes$max('2000'),
						$elm$html$Html$Attributes$step('100')
					]),
				_List_Nil)
			]));
};
var $author$project$View$Dialog$MapViewer$viewFormatOptions = function (options) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__format-options')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$label,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__radio')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$input,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$type_('radio'),
								$elm$html$Html$Attributes$name('mapFormat'),
								$elm$html$Html$Attributes$checked(!options.b9),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$MapViewerMsg(
									$author$project$Update$MapViewer$SelectMapFormat('svg')))
							]),
						_List_Nil),
						$elm$html$Html$text('Static Map (SVG) - current year')
					])),
				A2(
				$elm$html$Html$label,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__radio')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$input,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$type_('radio'),
								$elm$html$Html$Attributes$name('mapFormat'),
								$elm$html$Html$Attributes$checked(options.b9 === 1),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$MapViewerMsg(
									$author$project$Update$MapViewer$SelectMapFormat('gif')))
							]),
						_List_Nil),
						$elm$html$Html$text('Animated Map (GIF) - full history')
					])),
				function () {
				var _v0 = options.b9;
				if (_v0 === 1) {
					return $author$project$View$Dialog$MapViewer$viewGifDelayInput(options.dZ);
				} else {
					return $elm$html$Html$text('');
				}
			}()
			]));
};
var $author$project$Update$MapViewer$SelectMapPreset = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$MapViewer$UpdateMapHeight = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$MapViewer$UpdateMapWidth = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$Dialog$MapViewer$viewResolutionOptions = function (options) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__resolution')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__presets')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$label,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Preset:')
							])),
						A2(
						$elm$html$Html$select,
						_List_fromArray(
							[
								$elm$html$Html$Events$onInput(
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$SelectMapPreset))
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value('800x600'),
										$elm$html$Html$Attributes$selected((options.f8 === 800) && (options.d4 === 600))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('800 x 600')
									])),
								A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value('1024x768'),
										$elm$html$Html$Attributes$selected((options.f8 === 1024) && (options.d4 === 768))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('1024 x 768')
									])),
								A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value('1920x1080'),
										$elm$html$Html$Attributes$selected((options.f8 === 1920) && (options.d4 === 1080))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('1920 x 1080 (Full HD)')
									])),
								A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value('2560x1440'),
										$elm$html$Html$Attributes$selected((options.f8 === 2560) && (options.d4 === 1440))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('2560 x 1440 (2K)')
									])),
								A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value('custom')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Custom')
									]))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__custom-size')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$label,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Width:')
							])),
						A2(
						$elm$html$Html$input,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$type_('number'),
								$elm$html$Html$Attributes$value(
								$elm$core$String$fromInt(options.f8)),
								$elm$html$Html$Events$onInput(
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$UpdateMapWidth)),
								$elm$html$Html$Attributes$min('400'),
								$elm$html$Html$Attributes$max('4096')
							]),
						_List_Nil),
						A2(
						$elm$html$Html$label,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Height:')
							])),
						A2(
						$elm$html$Html$input,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$type_('number'),
								$elm$html$Html$Attributes$value(
								$elm$core$String$fromInt(options.d4)),
								$elm$html$Html$Events$onInput(
								A2($elm$core$Basics$composeL, $author$project$Msg$MapViewerMsg, $author$project$Update$MapViewer$UpdateMapHeight)),
								$elm$html$Html$Attributes$min('300'),
								$elm$html$Html$Attributes$max('4096')
							]),
						_List_Nil)
					]))
			]));
};
var $author$project$View$Dialog$MapViewer$viewOptionsPanel = function (options) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog__options')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$h3,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__section-title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Output Format')
					])),
				$author$project$View$Dialog$MapViewer$viewFormatOptions(options),
				A2(
				$elm$html$Html$h3,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__section-title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Resolution')
					])),
				$author$project$View$Dialog$MapViewer$viewResolutionOptions(options),
				A2(
				$elm$html$Html$h3,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('map-viewer-dialog__section-title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Display Options')
					])),
				$author$project$View$Dialog$MapViewer$viewDisplayOptions(options)
			]));
};
var $author$project$View$Dialog$MapViewer$viewBody = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dialog__body map-viewer-dialog__body')
			]),
		_List_fromArray(
			[
				$author$project$View$Dialog$MapViewer$viewOptionsPanel(form.b4),
				$author$project$View$Dialog$MapViewer$viewMapDisplay(form)
			]));
};
var $author$project$Update$MapViewer$GenerateAnimatedMap = {$: 18};
var $author$project$Update$MapViewer$GenerateMap = {$: 11};
var $author$project$View$Dialog$MapViewer$viewGenerateButton = function (form) {
	var _v0 = form.b4.b9;
	if (!_v0) {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn--primary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$GenerateMap)),
						$elm$html$Html$Attributes$disabled(form.bx || form.by)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						form.bx ? 'Generating...' : 'Generate Map')
					]))
			]);
	} else {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn--primary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$GenerateAnimatedMap)),
						$elm$html$Html$Attributes$disabled(form.bx || form.by)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						form.by ? 'Generating...' : 'Generate Animated Map')
					]))
			]);
	}
};
var $author$project$Update$MapViewer$SaveGif = {$: 20};
var $author$project$Update$MapViewer$SaveMap = {$: 13};
var $author$project$View$Dialog$MapViewer$viewSaveButton = function (form) {
	var _v0 = _Utils_Tuple2(form.bw, form.bv);
	if (!_v0.a.$) {
		return _List_fromArray(
			[
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn--secondary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$SaveMap)),
						$elm$html$Html$Attributes$disabled(form.cx)
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						form.cx ? 'Saving...' : 'Save SVG')
					]))
			]);
	} else {
		if (!_v0.b.$) {
			var _v1 = _v0.a;
			return _List_fromArray(
				[
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('btn btn--secondary'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$MapViewerMsg($author$project$Update$MapViewer$SaveGif)),
							$elm$html$Html$Attributes$disabled(form.cx)
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							form.cx ? 'Saving...' : 'Save GIF')
						]))
				]);
		} else {
			var _v2 = _v0.a;
			var _v3 = _v0.b;
			return _List_Nil;
		}
	}
};
var $author$project$View$Dialog$MapViewer$viewFooter = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dialog__footer')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__actions')
					]),
				_Utils_ap(
					$author$project$View$Dialog$MapViewer$viewGenerateButton(form),
					_Utils_ap(
						$author$project$View$Dialog$MapViewer$viewSaveButton(form),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Close')
									]))
							]))))
			]));
};
var $author$project$View$Dialog$MapViewer$viewHeader = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dialog__header')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$h2,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						'Map Viewer - Year ' + $elm$core$String$fromInt(form.df))
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__close'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('×')
					]))
			]));
};
var $author$project$View$Dialog$MapViewer$viewMapViewerDialog = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('map-viewer-dialog')
			]),
		_List_fromArray(
			[
				$author$project$View$Dialog$MapViewer$viewHeader(form),
				$author$project$View$Dialog$MapViewer$viewBody(form),
				$author$project$View$Dialog$MapViewer$viewFooter(form)
			]));
};
var $author$project$Update$RaceBuilder$CreateRaceFromExisting = {$: 43};
var $author$project$Update$RaceBuilder$SubmitRaceBuilder = {$: 44};
var $author$project$View$Dialog$RaceBuilder$viewFooter = function (form) {
	var isViewMode = function () {
		var _v1 = form.bV;
		if (_v1.$ === 1) {
			return true;
		} else {
			return false;
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
			]),
		_List_fromArray(
			[
				function () {
				var _v0 = form.dN;
				if (!_v0.$) {
					var err = _v0.a;
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__error')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(err)
							]));
				} else {
					return $elm$html$Html$text('');
				}
			}(),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn-secondary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						isViewMode ? 'Close' : 'Cancel')
					])),
				isViewMode ? A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn-primary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$CreateRaceFromExisting))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Create Race from This')
					])) : A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn-primary'),
						$elm$html$Html$Attributes$disabled((!form.c9.bN) || form.e),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$SubmitRaceBuilder))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						form.e ? 'Creating...' : 'Create Race')
					]))
			]));
};
var $author$project$View$Dialog$RaceBuilder$viewHeader = function (mode) {
	var title = function () {
		if (!mode.$) {
			return 'Race Builder';
		} else {
			var raceName = mode.a.ax;
			return 'View Race: ' + raceName;
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('dialog__header')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$h2,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(title)
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__close'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('x')
					]))
			]));
};
var $author$project$View$Dialog$RaceBuilder$viewValidationError = function (err) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-builder__error')
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(err.bU)
			]));
};
var $author$project$View$Dialog$RaceBuilder$viewPointsBar = function (validation) {
	var pointsClass = (validation.ci < 0) ? 'race-builder__points--negative' : ((!validation.ci) ? 'race-builder__points--zero' : 'race-builder__points--positive');
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-builder__points-bar')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__points ' + pointsClass)
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__points-label')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Advantage Points: ')
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__points-value')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								$elm$core$String$fromInt(validation.ci))
							]))
					])),
				(!validation.bN) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__errors')
					]),
				A2($elm$core$List$map, $author$project$View$Dialog$RaceBuilder$viewValidationError, validation.bo)) : ((!$elm$core$List$isEmpty(validation.db)) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__warnings')
					]),
				A2(
					$elm$core$List$map,
					function (w) {
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__warning')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(w)
								]));
					},
					validation.db)) : $elm$html$Html$text(''))
			]));
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderColonistsPerResource = function (a) {
	return {$: 25, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoriesUseLessGerm = function (a) {
	return {$: 29, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoryCost = function (a) {
	return {$: 27, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoryCount = function (a) {
	return {$: 28, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoryOutput = function (a) {
	return {$: 26, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderMineCost = function (a) {
	return {$: 31, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderMineCount = function (a) {
	return {$: 32, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderMineOutput = function (a) {
	return {$: 30, a: a};
};
var $elm$html$Html$h4 = _VirtualDom_node('h4');
var $elm$core$Basics$composeR = F3(
	function (f, g, x) {
		return g(
			f(x));
	});
var $author$project$View$Dialog$RaceBuilder$viewEconomyRow = function (opts) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-builder__economy-row')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__economy-text')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(opts.K)
					])),
				A2(
				$elm$html$Html$input,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$type_('number'),
						$elm$html$Html$Attributes$class('race-builder__economy-input'),
						$elm$html$Html$Attributes$value(
						$elm$core$String$fromInt(opts.D)),
						$elm$html$Html$Attributes$min(
						$elm$core$String$fromInt(opts.H)),
						$elm$html$Html$Attributes$max(
						$elm$core$String$fromInt(opts.G)),
						$elm$html$Html$Attributes$step(
						$elm$core$String$fromInt(opts.L)),
						$elm$html$Html$Events$onInput(
						A2(
							$elm$core$Basics$composeR,
							$elm$core$String$toInt,
							A2(
								$elm$core$Basics$composeR,
								$elm$core$Maybe$withDefault(opts.D),
								opts.I))),
						$elm$html$Html$Attributes$disabled(opts.l)
					]),
				_List_Nil),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__economy-text')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(opts.M)
					]))
			]));
};
var $author$project$View$Dialog$RaceBuilder$viewEconomyTab = F2(
	function (config, isReadOnly) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__economy')
				]),
			_List_fromArray(
				[
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 2500,
						H: 700,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderColonistsPerResource),
						K: 'One resource is generated each year for every ',
						L: 100,
						M: ' colonists.',
						D: config.du
					}),
					A2(
					$elm$html$Html$h4,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__section-title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Factories')
						])),
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 15,
						H: 5,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoryOutput),
						K: 'Every 10 factories produce ',
						L: 1,
						M: ' resources each year.',
						D: config.dV
					}),
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 25,
						H: 5,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoryCost),
						K: 'Factories require ',
						L: 1,
						M: ' resources to build.',
						D: config.dT
					}),
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 25,
						H: 5,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderFactoryCount),
						K: 'Every 10,000 colonists may operate up to ',
						L: 1,
						M: ' factories.',
						D: config.dU
					}),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__checkbox-field')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('checkbox'),
									$elm$html$Html$Attributes$checked(config.dS),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$RaceBuilderMsg(
										$author$project$Update$RaceBuilder$UpdateRaceBuilderFactoriesUseLessGerm(!config.dS))),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil),
							$elm$html$Html$text(' Factories cost 1kT less of Germanium to build')
						])),
					A2(
					$elm$html$Html$h4,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__section-title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Mines')
						])),
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 25,
						H: 5,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderMineOutput),
						K: 'Every 10 mines produce up to ',
						L: 1,
						M: ' kT of each mineral each year.',
						D: config.ev
					}),
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 15,
						H: 2,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderMineCost),
						K: 'Mines require ',
						L: 1,
						M: ' resources to build.',
						D: config.et
					}),
					$author$project$View$Dialog$RaceBuilder$viewEconomyRow(
					{
						l: isReadOnly,
						G: 25,
						H: 5,
						I: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderMineCount),
						K: 'Every 10,000 colonists may operate up to ',
						L: 1,
						M: ' mines.',
						D: config.eu
					})
				]));
	});
var $author$project$Model$GravityExpandBtn = 0;
var $author$project$Model$GravityLeftBtn = 2;
var $author$project$Model$GravityRightBtn = 3;
var $author$project$Model$GravityShrinkBtn = 1;
var $author$project$Model$RadiationExpandBtn = 8;
var $author$project$Model$RadiationLeftBtn = 10;
var $author$project$Model$RadiationRightBtn = 11;
var $author$project$Model$RadiationShrinkBtn = 9;
var $author$project$Model$TemperatureExpandBtn = 4;
var $author$project$Model$TemperatureLeftBtn = 6;
var $author$project$Model$TemperatureRightBtn = 7;
var $author$project$Model$TemperatureShrinkBtn = 5;
var $author$project$Update$RaceBuilder$UpdateRaceBuilderGravityCenter = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderGravityImmune = function (a) {
	return {$: 14, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderGravityWidth = function (a) {
	return {$: 13, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderGrowthRate = function (a) {
	return {$: 21, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderRadiationCenter = function (a) {
	return {$: 18, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderRadiationImmune = function (a) {
	return {$: 20, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderRadiationWidth = function (a) {
	return {$: 19, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderTemperatureCenter = function (a) {
	return {$: 15, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderTemperatureImmune = function (a) {
	return {$: 17, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderTemperatureWidth = function (a) {
	return {$: 16, a: a};
};
var $author$project$Update$RaceBuilder$HabButtonPressed = function (a) {
	return {$: 22, a: a};
};
var $author$project$Update$RaceBuilder$HabButtonReleased = {$: 23};
var $elm$html$Html$Events$onMouseDown = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mousedown',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$html$Html$Events$onMouseLeave = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mouseleave',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$html$Html$Events$onMouseUp = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mouseup',
		$elm$json$Json$Decode$succeed(msg));
};
var $author$project$View$Dialog$RaceBuilder$viewHabRange = function (opts) {
	var minVal = A2($elm$core$Basics$max, 0, opts.ae - opts.f8);
	var maxVal = A2($elm$core$Basics$min, 100, opts.ae + opts.f8);
	var canShrink = (opts.f8 > 1) && (!opts.l);
	var canMoveRight = (maxVal < 100) && (!opts.l);
	var canMoveLeft = (minVal > 0) && (!opts.l);
	var canExpand = (opts.f8 < 50) && (!opts.l);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-builder__hab-section')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__hab-row')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-label')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(opts.aq)
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-btn race-builder__hab-btn--move'),
								$elm$html$Html$Attributes$disabled((!canMoveLeft) || opts.x),
								$elm$html$Html$Events$onMouseDown(
								$author$project$Msg$RaceBuilderMsg(
									$author$project$Update$RaceBuilder$HabButtonPressed(opts.ar))),
								$elm$html$Html$Events$onMouseUp(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Events$onMouseLeave(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Attributes$title('Move range left (hold to repeat)')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('<')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-bar')
							]),
						_List_fromArray(
							[
								opts.x ? $elm$html$Html$text('') : A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('race-builder__hab-bar-fill'),
										A2(
										$elm$html$Html$Attributes$style,
										'left',
										$elm$core$String$fromInt(minVal) + '%'),
										A2(
										$elm$html$Html$Attributes$style,
										'width',
										$elm$core$String$fromInt(
											A2($elm$core$Basics$max, 1, maxVal - minVal)) + '%'),
										A2($elm$html$Html$Attributes$style, 'background-color', opts.am)
									]),
								_List_Nil)
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-btn race-builder__hab-btn--move'),
								$elm$html$Html$Attributes$disabled((!canMoveRight) || opts.x),
								$elm$html$Html$Events$onMouseDown(
								$author$project$Msg$RaceBuilderMsg(
									$author$project$Update$RaceBuilder$HabButtonPressed(opts.ay))),
								$elm$html$Html$Events$onMouseUp(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Events$onMouseLeave(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Attributes$title('Move range right (hold to repeat)')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('>')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-range-stack')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('race-builder__hab-range-val')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(opts.au)
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('race-builder__hab-range-to')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('to')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('race-builder__hab-range-val')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(opts.at)
									]))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__hab-controls')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-btn'),
								$elm$html$Html$Attributes$disabled((!canExpand) || opts.x),
								$elm$html$Html$Events$onMouseDown(
								$author$project$Msg$RaceBuilderMsg(
									$author$project$Update$RaceBuilder$HabButtonPressed(opts.ao))),
								$elm$html$Html$Events$onMouseUp(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Events$onMouseLeave(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Attributes$title('Expand range (hold to repeat)')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('<< >>')
							])),
						A2(
						$elm$html$Html$label,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-immune')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$input,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$type_('checkbox'),
										$elm$html$Html$Attributes$checked(opts.x),
										$elm$html$Html$Events$onClick(
										opts.av(!opts.x)),
										$elm$html$Html$Attributes$disabled(opts.l)
									]),
								_List_Nil),
								$elm$html$Html$text('Immune')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__hab-btn'),
								$elm$html$Html$Attributes$disabled((!canShrink) || opts.x),
								$elm$html$Html$Events$onMouseDown(
								$author$project$Msg$RaceBuilderMsg(
									$author$project$Update$RaceBuilder$HabButtonPressed(opts.aC))),
								$elm$html$Html$Events$onMouseUp(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Events$onMouseLeave(
								$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$HabButtonReleased)),
								$elm$html$Html$Attributes$title('Shrink range (hold to repeat)')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('>> <<')
							]))
					]))
			]));
};
var $author$project$View$Dialog$RaceBuilder$viewHabitabilityTab = F3(
	function (config, habDisplay, isReadOnly) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__habitability')
				]),
			_List_fromArray(
				[
					$author$project$View$Dialog$RaceBuilder$viewHabRange(
					{
						am: '#4a9eff',
						ae: config.d_,
						ao: 0,
						x: config.d$,
						l: isReadOnly,
						aq: 'Gravity',
						ar: 2,
						at: habDisplay.bC,
						au: habDisplay.bD,
						aL: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderGravityCenter),
						av: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderGravityImmune),
						aM: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderGravityWidth),
						aO: habDisplay.bE,
						ay: 3,
						aC: 1,
						f8: config.d0
					}),
					$author$project$View$Dialog$RaceBuilder$viewHabRange(
					{
						am: '#ff6b4a',
						ae: config.fD,
						ao: 4,
						x: config.fE,
						l: isReadOnly,
						aq: 'Temperature',
						ar: 6,
						at: habDisplay.c1,
						au: habDisplay.c2,
						aL: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderTemperatureCenter),
						av: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderTemperatureImmune),
						aM: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderTemperatureWidth),
						aO: habDisplay.c3,
						ay: 7,
						aC: 5,
						f8: config.fF
					}),
					$author$project$View$Dialog$RaceBuilder$viewHabRange(
					{
						am: '#4aff6b',
						ae: config.eZ,
						ao: 8,
						x: config.e_,
						l: isReadOnly,
						aq: 'Radiation',
						ar: 10,
						at: habDisplay.cq,
						au: habDisplay.cr,
						aL: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderRadiationCenter),
						av: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderRadiationImmune),
						aM: A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderRadiationWidth),
						aO: habDisplay.cs,
						ay: 11,
						aC: 9,
						f8: config.e$
					}),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__hab-section')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__hab-header')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__hab-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Growth Rate')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__hab-value')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$fromInt(config.d1) + '%')
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__growth-slider')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__growth-min')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('1%')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$type_('range'),
											$elm$html$Html$Attributes$class('race-builder__slider'),
											$elm$html$Html$Attributes$min('1'),
											$elm$html$Html$Attributes$max('20'),
											$elm$html$Html$Attributes$value(
											$elm$core$String$fromInt(config.d1)),
											$elm$html$Html$Events$onInput(
											A2(
												$elm$core$Basics$composeR,
												$elm$core$String$toInt,
												A2(
													$elm$core$Basics$composeR,
													$elm$core$Maybe$withDefault(15),
													A2($elm$core$Basics$composeR, $author$project$Update$RaceBuilder$UpdateRaceBuilderGrowthRate, $author$project$Msg$RaceBuilderMsg)))),
											$elm$html$Html$Attributes$disabled(isReadOnly)
										]),
									_List_Nil),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__growth-max')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('20%')
										]))
								]))
						]))
				]));
	});
var $author$project$Update$RaceBuilder$SelectCustomTemplate = {$: 4};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderIcon = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderLeftoverPoints = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderPassword = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderPluralName = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderSingularName = function (a) {
	return {$: 5, a: a};
};
var $author$project$Api$LeftoverPointsOption$all = _List_fromArray(
	[0, 1, 2, 3, 4]);
var $elm$html$Html$fieldset = _VirtualDom_node('fieldset');
var $elm$html$Html$Attributes$for = $elm$html$Html$Attributes$stringProperty('htmlFor');
var $elm$html$Html$legend = _VirtualDom_node('legend');
var $elm$html$Html$Attributes$maxlength = function (n) {
	return A2(
		_VirtualDom_attribute,
		'maxlength',
		$elm$core$String$fromInt(n));
};
var $elm$core$String$cons = _String_cons;
var $elm$core$String$fromChar = function (_char) {
	return A2($elm$core$String$cons, _char, '');
};
var $elm$core$Bitwise$and = _Bitwise_and;
var $elm$core$Bitwise$shiftRightBy = _Bitwise_shiftRightBy;
var $elm$core$String$repeatHelp = F3(
	function (n, chunk, result) {
		return (n <= 0) ? result : A3(
			$elm$core$String$repeatHelp,
			n >> 1,
			_Utils_ap(chunk, chunk),
			(!(n & 1)) ? result : _Utils_ap(result, chunk));
	});
var $elm$core$String$repeat = F2(
	function (n, chunk) {
		return A3($elm$core$String$repeatHelp, n, chunk, '');
	});
var $elm$core$String$padLeft = F3(
	function (n, _char, string) {
		return _Utils_ap(
			A2(
				$elm$core$String$repeat,
				n - $elm$core$String$length(string),
				$elm$core$String$fromChar(_char)),
			string);
	});
var $author$project$View$Dialog$RaceBuilder$raceIconPath = function (iconNum) {
	return '/images/race_icons/' + (A3(
		$elm$core$String$padLeft,
		2,
		'0',
		$elm$core$String$fromInt(iconNum)) + '.png');
};
var $author$project$Api$LeftoverPointsOption$toString = function (option) {
	switch (option) {
		case 0:
			return 'Surface minerals';
		case 1:
			return 'Mineral concentrations';
		case 2:
			return 'Mines';
		case 3:
			return 'Factories';
		default:
			return 'Defenses';
	}
};
var $author$project$Update$RaceBuilder$LoadRaceTemplate = function (a) {
	return {$: 2, a: a};
};
var $author$project$View$Dialog$RaceBuilder$viewTemplateOption = F4(
	function (templateId, displayName, selectedTemplate, isReadOnly) {
		return A2(
			$elm$html$Html$label,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__predefined-option')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$type_('radio'),
							$elm$html$Html$Attributes$name('template'),
							$elm$html$Html$Attributes$checked(
							_Utils_eq(selectedTemplate, templateId)),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$RaceBuilderMsg(
								$author$project$Update$RaceBuilder$LoadRaceTemplate(templateId))),
							$elm$html$Html$Attributes$disabled(isReadOnly)
						]),
					_List_Nil),
					$elm$html$Html$text(displayName)
				]));
	});
var $author$project$View$Dialog$RaceBuilder$wrapIcon = function (n) {
	return (n < 1) ? 32 : ((n > 32) ? 1 : n);
};
var $author$project$View$Dialog$RaceBuilder$viewIdentityTab = F3(
	function (config, selectedTemplate, isReadOnly) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__identity')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__identity-row')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$label,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__identity-label'),
									$elm$html$Html$Attributes$for('singularName')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Race Name:')
								])),
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('text'),
									$elm$html$Html$Attributes$class('race-builder__identity-input'),
									$elm$html$Html$Attributes$id('singularName'),
									$elm$html$Html$Attributes$value(config.fu),
									$elm$html$Html$Events$onInput(
									A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderSingularName)),
									$elm$html$Html$Attributes$maxlength(15),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__identity-row')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$label,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__identity-label'),
									$elm$html$Html$Attributes$for('pluralName')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Plural Race Name:')
								])),
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('text'),
									$elm$html$Html$Attributes$class('race-builder__identity-input'),
									$elm$html$Html$Attributes$id('pluralName'),
									$elm$html$Html$Attributes$value(config.eV),
									$elm$html$Html$Events$onInput(
									A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderPluralName)),
									$elm$html$Html$Attributes$maxlength(15),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__identity-row')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$label,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__identity-label'),
									$elm$html$Html$Attributes$for('password')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Password:')
								])),
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('password'),
									$elm$html$Html$Attributes$class('race-builder__identity-input race-builder__identity-input--short'),
									$elm$html$Html$Attributes$id('password'),
									$elm$html$Html$Attributes$value(config.eP),
									$elm$html$Html$Events$onInput(
									A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderPassword)),
									$elm$html$Html$Attributes$maxlength(15),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil)
						])),
					A2(
					$elm$html$Html$fieldset,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__predefined')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$legend,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text('Predefined Races')
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__predefined-grid')
								]),
							_List_fromArray(
								[
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'humanoid', 'Humanoid', selectedTemplate, isReadOnly),
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'silicanoid', 'Silicanoid', selectedTemplate, isReadOnly),
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'rabbitoid', 'Rabbitoid', selectedTemplate, isReadOnly),
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'antetheral', 'Antetheral', selectedTemplate, isReadOnly),
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'insectoid', 'Insectoid', selectedTemplate, isReadOnly),
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'random', 'Random', selectedTemplate, isReadOnly),
									A4($author$project$View$Dialog$RaceBuilder$viewTemplateOption, 'nucleotid', 'Nucleotoid', selectedTemplate, isReadOnly),
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__predefined-option')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$input,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$type_('radio'),
													$elm$html$Html$Attributes$name('template'),
													$elm$html$Html$Attributes$checked(selectedTemplate === 'custom'),
													$elm$html$Html$Events$onClick(
													$author$project$Msg$RaceBuilderMsg($author$project$Update$RaceBuilder$SelectCustomTemplate)),
													$elm$html$Html$Attributes$disabled(isReadOnly)
												]),
											_List_Nil),
											$elm$html$Html$text('Custom')
										]))
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__bottom-row')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__leftover-section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$for('leftover')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Spend up to 50 leftover advantage points on:')
										])),
									A2(
									$elm$html$Html$select,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__leftover-select'),
											$elm$html$Html$Attributes$id('leftover'),
											$elm$html$Html$Events$onInput(
											function (s) {
												var _v0 = A2(
													$elm$core$Maybe$andThen,
													$author$project$Api$LeftoverPointsOption$fromInt,
													$elm$core$String$toInt(s));
												if (!_v0.$) {
													var opt = _v0.a;
													return $author$project$Msg$RaceBuilderMsg(
														$author$project$Update$RaceBuilder$UpdateRaceBuilderLeftoverPoints(opt));
												} else {
													return $author$project$Msg$RaceBuilderMsg(
														$author$project$Update$RaceBuilder$UpdateRaceBuilderLeftoverPoints(0));
												}
											}),
											$elm$html$Html$Attributes$disabled(isReadOnly)
										]),
									A2(
										$elm$core$List$map,
										function (opt) {
											return A2(
												$elm$html$Html$option,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$value(
														$elm$core$String$fromInt(
															$author$project$Api$LeftoverPointsOption$toInt(opt))),
														$elm$html$Html$Attributes$selected(
														_Utils_eq(config.en, opt))
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														$author$project$Api$LeftoverPointsOption$toString(opt))
													]));
										},
										$author$project$Api$LeftoverPointsOption$all))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__icon-picker')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$img,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$src(
											$author$project$View$Dialog$RaceBuilder$raceIconPath(config.d7)),
											$elm$html$Html$Attributes$alt(
											'Race icon ' + $elm$core$String$fromInt(config.d7)),
											$elm$html$Html$Attributes$class('race-builder__icon-image')
										]),
									_List_Nil),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__icon-nav')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('race-builder__icon-btn'),
													$elm$html$Html$Events$onClick(
													$author$project$Msg$RaceBuilderMsg(
														$author$project$Update$RaceBuilder$UpdateRaceBuilderIcon(
															$author$project$View$Dialog$RaceBuilder$wrapIcon(config.d7 - 1)))),
													$elm$html$Html$Attributes$disabled(isReadOnly),
													$elm$html$Html$Attributes$title('Previous icon')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('<')
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('race-builder__icon-btn'),
													$elm$html$Html$Events$onClick(
													$author$project$Msg$RaceBuilderMsg(
														$author$project$Update$RaceBuilder$UpdateRaceBuilderIcon(
															$author$project$View$Dialog$RaceBuilder$wrapIcon(config.d7 + 1)))),
													$elm$html$Html$Attributes$disabled(isReadOnly),
													$elm$html$Html$Attributes$title('Next icon')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('>')
												]))
										]))
								]))
						]))
				]));
	});
var $author$project$Update$RaceBuilder$ToggleRaceBuilderLRT = function (a) {
	return {$: 11, a: a};
};
var $author$project$View$Dialog$RaceBuilder$viewLRTOption = F4(
	function (info, lrt, selectedLrts, isReadOnly) {
		var isSelected = A2($elm$core$List$member, lrt, selectedLrts);
		return A2(
			$elm$html$Html$label,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__lrt-option'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('is-selected', isSelected)
						]))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$type_('checkbox'),
							$elm$html$Html$Attributes$class('race-builder__lrt-checkbox'),
							$elm$html$Html$Attributes$checked(isSelected),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$RaceBuilderMsg(
								$author$project$Update$RaceBuilder$ToggleRaceBuilderLRT(lrt))),
							$elm$html$Html$Attributes$disabled(isReadOnly)
						]),
					_List_Nil),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__lrt-name')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(info.ey)
						]))
				]));
	});
var $author$project$View$Dialog$RaceBuilder$viewLRTTab = F3(
	function (config, lrtInfos, isReadOnly) {
		var getLRTInfo = function (lrt) {
			return $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (l) {
						return _Utils_eq(
							l.bJ,
							$author$project$Api$LRT$toInt(lrt));
					},
					lrtInfos));
		};
		var renderLRT = function (lrt) {
			var _v1 = getLRTInfo(lrt);
			if (!_v1.$) {
				var info = _v1.a;
				return A4($author$project$View$Dialog$RaceBuilder$viewLRTOption, info, lrt, config.eo, isReadOnly);
			} else {
				return $elm$html$Html$text('');
			}
		};
		var firstSelectedLRTInfo = A2(
			$elm$core$Maybe$andThen,
			getLRTInfo,
			$elm$core$List$head(config.eo));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__lrt')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__lrt-grid')
						]),
					_List_fromArray(
						[
							renderLRT(0),
							renderLRT(7),
							renderLRT(1),
							renderLRT(8),
							renderLRT(2),
							renderLRT(9),
							renderLRT(3),
							renderLRT(10),
							renderLRT(4),
							renderLRT(11),
							renderLRT(5),
							renderLRT(12),
							renderLRT(6),
							renderLRT(13)
						])),
					function () {
					if (!firstSelectedLRTInfo.$) {
						var info = firstSelectedLRTInfo.a;
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__trait-description')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__trait-description-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(info.ey)
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('race-builder__trait-description-box')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(info.bj)
										]))
								]));
					} else {
						return $elm$html$Html$text('');
					}
				}()
				]));
	});
var $author$project$Update$RaceBuilder$UpdateRaceBuilderPRT = function (a) {
	return {$: 10, a: a};
};
var $author$project$View$Dialog$RaceBuilder$viewPRTOption = F4(
	function (info, prt, currentPrt, isReadOnly) {
		return A2(
			$elm$html$Html$label,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__prt-option'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'is-selected',
							_Utils_eq(prt, currentPrt))
						]))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$type_('radio'),
							$elm$html$Html$Attributes$class('race-builder__prt-radio'),
							$elm$html$Html$Attributes$checked(
							_Utils_eq(prt, currentPrt)),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$RaceBuilderMsg(
								$author$project$Update$RaceBuilder$UpdateRaceBuilderPRT(prt))),
							$elm$html$Html$Attributes$disabled(isReadOnly)
						]),
					_List_Nil),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__prt-name')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(info.ey)
						]))
				]));
	});
var $author$project$View$Dialog$RaceBuilder$viewPRTTab = F3(
	function (config, prtInfos, isReadOnly) {
		var getPRTInfo = function (prt) {
			return $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (p) {
						return _Utils_eq(
							p.bJ,
							$author$project$Api$PRT$toInt(prt));
					},
					prtInfos));
		};
		var renderPRT = function (prt) {
			var _v0 = getPRTInfo(prt);
			if (!_v0.$) {
				var info = _v0.a;
				return A4($author$project$View$Dialog$RaceBuilder$viewPRTOption, info, prt, config.eW, isReadOnly);
			} else {
				return $elm$html$Html$text('');
			}
		};
		var selectedPRTDesc = A2(
			$elm$core$Maybe$withDefault,
			'',
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.bj;
				},
				getPRTInfo(config.eW)));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__prt')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__prt-grid')
						]),
					_List_fromArray(
						[
							renderPRT(0),
							renderPRT(5),
							renderPRT(1),
							renderPRT(6),
							renderPRT(2),
							renderPRT(7),
							renderPRT(3),
							renderPRT(8),
							renderPRT(4),
							renderPRT(9)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__trait-description')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__trait-description-label')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Description of Trait')
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('race-builder__trait-description-box')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(selectedPRTDesc)
								]))
						]))
				]));
	});
var $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchBiotech = function (a) {
	return {$: 38, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchConstruction = function (a) {
	return {$: 36, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchElectronics = function (a) {
	return {$: 37, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchEnergy = function (a) {
	return {$: 33, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchPropulsion = function (a) {
	return {$: 35, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchWeapons = function (a) {
	return {$: 34, a: a};
};
var $author$project$Update$RaceBuilder$UpdateRaceBuilderTechsStartHigh = function (a) {
	return {$: 39, a: a};
};
var $author$project$View$Dialog$RaceBuilder$viewResearchBox = F4(
	function (fieldName, currentLevel, onChange, isReadOnly) {
		return A2(
			$elm$html$Html$fieldset,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__research-box')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$legend,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__research-title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(fieldName + ' Research')
						])),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__research-option')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('radio'),
									$elm$html$Html$Attributes$name('research-' + fieldName),
									$elm$html$Html$Attributes$checked(!currentLevel),
									$elm$html$Html$Events$onClick(
									onChange(0)),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil),
							$elm$html$Html$text('Costs 75% extra')
						])),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__research-option')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('radio'),
									$elm$html$Html$Attributes$name('research-' + fieldName),
									$elm$html$Html$Attributes$checked(currentLevel === 1),
									$elm$html$Html$Events$onClick(
									onChange(1)),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil),
							$elm$html$Html$text('Costs standard amount')
						])),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__research-option')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('radio'),
									$elm$html$Html$Attributes$name('research-' + fieldName),
									$elm$html$Html$Attributes$checked(currentLevel === 2),
									$elm$html$Html$Events$onClick(
									onChange(2)),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil),
							$elm$html$Html$text('Costs 50% less')
						]))
				]));
	});
var $author$project$View$Dialog$RaceBuilder$viewResearchTab = F2(
	function (config, isReadOnly) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__research')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__research-grid')
						]),
					_List_fromArray(
						[
							A4(
							$author$project$View$Dialog$RaceBuilder$viewResearchBox,
							'Energy',
							config.e7,
							A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchEnergy),
							isReadOnly),
							A4(
							$author$project$View$Dialog$RaceBuilder$viewResearchBox,
							'Construction',
							config.e5,
							A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchConstruction),
							isReadOnly),
							A4(
							$author$project$View$Dialog$RaceBuilder$viewResearchBox,
							'Weapons',
							config.e9,
							A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchWeapons),
							isReadOnly),
							A4(
							$author$project$View$Dialog$RaceBuilder$viewResearchBox,
							'Electronics',
							config.e6,
							A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchElectronics),
							isReadOnly),
							A4(
							$author$project$View$Dialog$RaceBuilder$viewResearchBox,
							'Propulsion',
							config.e8,
							A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchPropulsion),
							isReadOnly),
							A4(
							$author$project$View$Dialog$RaceBuilder$viewResearchBox,
							'Biotechnology',
							config.e4,
							A2($elm$core$Basics$composeL, $author$project$Msg$RaceBuilderMsg, $author$project$Update$RaceBuilder$UpdateRaceBuilderResearchBiotech),
							isReadOnly)
						])),
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('race-builder__checkbox-field')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('checkbox'),
									$elm$html$Html$Attributes$checked(config.fC),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$RaceBuilderMsg(
										$author$project$Update$RaceBuilder$UpdateRaceBuilderTechsStartHigh(!config.fC))),
									$elm$html$Html$Attributes$disabled(isReadOnly)
								]),
							_List_Nil),
							$elm$html$Html$text('All \"Costs 75% extra\" research fields start at Tech 4')
						]))
				]));
	});
var $author$project$View$Dialog$RaceBuilder$viewTabContent = F5(
	function (tab, config, validation, selectedTemplate, isReadOnly) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__content')
				]),
			_List_fromArray(
				[
					function () {
					switch (tab) {
						case 0:
							return A3($author$project$View$Dialog$RaceBuilder$viewIdentityTab, config, selectedTemplate, isReadOnly);
						case 1:
							return A3($author$project$View$Dialog$RaceBuilder$viewPRTTab, config, validation.cn, isReadOnly);
						case 2:
							return A3($author$project$View$Dialog$RaceBuilder$viewLRTTab, config, validation.bT, isReadOnly);
						case 3:
							return A3($author$project$View$Dialog$RaceBuilder$viewHabitabilityTab, config, validation.bF, isReadOnly);
						case 4:
							return A2($author$project$View$Dialog$RaceBuilder$viewEconomyTab, config, isReadOnly);
						default:
							return A2($author$project$View$Dialog$RaceBuilder$viewResearchTab, config, isReadOnly);
					}
				}()
				]));
	});
var $author$project$Model$EconomyTab = 4;
var $author$project$Model$HabitabilityTab = 3;
var $author$project$Model$LesserTraitsTab = 2;
var $author$project$Model$PrimaryTraitTab = 1;
var $author$project$Model$ResearchTab = 5;
var $author$project$Update$RaceBuilder$SelectRaceBuilderTab = function (a) {
	return {$: 1, a: a};
};
var $author$project$View$Dialog$RaceBuilder$viewTab = F3(
	function (tab, label, activeTab) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('race-builder__tab'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'is-active',
							_Utils_eq(tab, activeTab))
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$RaceBuilderMsg(
						$author$project$Update$RaceBuilder$SelectRaceBuilderTab(tab)))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(label)
				]));
	});
var $author$project$View$Dialog$RaceBuilder$viewTabs = function (activeTab) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-builder__tabs')
			]),
		_List_fromArray(
			[
				A3($author$project$View$Dialog$RaceBuilder$viewTab, 0, 'Identity', activeTab),
				A3($author$project$View$Dialog$RaceBuilder$viewTab, 1, 'Primary Trait', activeTab),
				A3($author$project$View$Dialog$RaceBuilder$viewTab, 2, 'Lesser Traits', activeTab),
				A3($author$project$View$Dialog$RaceBuilder$viewTab, 3, 'Habitability', activeTab),
				A3($author$project$View$Dialog$RaceBuilder$viewTab, 4, 'Economy', activeTab),
				A3($author$project$View$Dialog$RaceBuilder$viewTab, 5, 'Research', activeTab)
			]));
};
var $author$project$View$Dialog$RaceBuilder$viewRaceBuilderDialog = function (form) {
	var isReadOnly = function () {
		var _v0 = form.bV;
		if (!_v0.$) {
			return false;
		} else {
			return true;
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-builder')
			]),
		_List_fromArray(
			[
				$author$project$View$Dialog$RaceBuilder$viewHeader(form.bV),
				$author$project$View$Dialog$RaceBuilder$viewTabs(form.aZ),
				$author$project$View$Dialog$RaceBuilder$viewPointsBar(form.c9),
				form.R ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-builder__content race-builder__content--loading')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-builder__loading')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Loading race data...')
							]))
					])) : A5($author$project$View$Dialog$RaceBuilder$viewTabContent, form.aZ, form.a9, form.c9, form.cF, isReadOnly),
				$author$project$View$Dialog$RaceBuilder$viewFooter(form)
			]));
};
var $author$project$Update$RaceBuilder$OpenRaceBuilder = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$Races$UploadRace = {$: 2};
var $author$project$Update$Races$DeleteRace = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Races$DownloadRace = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$RaceBuilder$ViewRaceInBuilder = F2(
	function (a, b) {
		return {$: 41, a: a, b: b};
	});
var $author$project$View$Dialog$Races$viewRaceCard = function (race) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('race-card')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-card__info')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-card__name')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(race.ez)
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('race-card__singular')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Singular: ' + race.eA)
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('race-card__actions')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$RaceBuilderMsg(
									A2($author$project$Update$RaceBuilder$ViewRaceInBuilder, race.d9, race.ez))),
								$elm$html$Html$Attributes$title('View race details')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('View')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$RacesMsg(
									$author$project$Update$Races$DownloadRace(race.d9))),
								$elm$html$Html$Attributes$title('Download race file')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Download')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--danger btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$RacesMsg(
									$author$project$Update$Races$DeleteRace(race.d9))),
								$elm$html$Html$Attributes$title('Delete race')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Delete')
							]))
					]))
			]));
};
var $author$project$View$Dialog$Races$viewRacesDialog = F2(
	function (errorMsg, races) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('My Races')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							function () {
							if (!errorMsg.$) {
								var err = errorMsg.a;
								return A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('dialog__error')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(err)
										]));
							} else {
								return $elm$html$Html$text('');
							}
						}(),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('races-dialog__actions')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn-primary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$RaceBuilderMsg(
												$author$project$Update$RaceBuilder$OpenRaceBuilder($author$project$Model$FromRacesDialog)))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Create Race')
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn-secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$RacesMsg($author$project$Update$Races$UploadRace))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Upload Race')
										]))
								])),
							$elm$core$List$isEmpty(races) ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('races-dialog__empty')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('No races uploaded yet')
								])) : A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('races-dialog__list')
								]),
							A2($elm$core$List$map, $author$project$View$Dialog$Races$viewRaceCard, races))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Close')
								]))
						]))
				]));
	});
var $author$project$Update$Auth$SubmitRegister = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Auth$SwitchToConnect = {$: 1};
var $author$project$Update$Auth$UpdateRegisterEmail = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Auth$UpdateRegisterMessage = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Auth$UpdateRegisterNickname = function (a) {
	return {$: 4, a: a};
};
var $elm$html$Html$textarea = _VirtualDom_node('textarea');
var $author$project$View$Dialog$Auth$viewRegisterDialog = F2(
	function (serverUrl, form) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Register Account')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					form.c$ ? _List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('register-success')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('register-success__icon')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('\u2713')
										])),
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('register-success__title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											form.cb ? 'Registration Pending Approval' : 'Registration Complete')
										])),
									A2(
									$elm$html$Html$p,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('register-success__message')
										]),
									form.cb ? _List_fromArray(
										[
											$elm$html$Html$text('You are now connected to the server.'),
											A2($elm$html$Html$br, _List_Nil, _List_Nil),
											$elm$html$Html$text('While waiting for approval, you can create and manage your races.'),
											A2($elm$html$Html$br, _List_Nil, _List_Nil),
											$elm$html$Html$text('Once approved, you\'ll be able to join and create sessions.')
										]) : _List_fromArray(
										[
											$elm$html$Html$text('You are now connected to the server with full access.')
										]))
								]))
						]) : _List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('connect-dialog__tabs')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('connect-dialog__tab'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$AuthMsg($author$project$Update$Auth$SwitchToConnect))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Login')
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('connect-dialog__tab is-active')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Register')
										]))
								])),
							$author$project$View$Helpers$viewFormError(form.dN),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Nickname')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('text'),
											$elm$html$Html$Attributes$placeholder('Choose a nickname'),
											$elm$html$Html$Attributes$value(form.b$),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$AuthMsg, $author$project$Update$Auth$UpdateRegisterNickname))
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Email')
										])),
									A2(
									$elm$html$Html$input,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$type_('email'),
											$elm$html$Html$Attributes$placeholder('your@email.com'),
											$elm$html$Html$Attributes$value(form.dK),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$AuthMsg, $author$project$Update$Auth$UpdateRegisterEmail))
										]),
									_List_Nil)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('form-group')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$label,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Message (optional)')
										])),
									A2(
									$elm$html$Html$textarea,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('form-input'),
											$elm$html$Html$Attributes$placeholder('Why do you want to join?'),
											$elm$html$Html$Attributes$value(form.bU),
											$elm$html$Html$Events$onInput(
											A2($elm$core$Basics$composeL, $author$project$Msg$AuthMsg, $author$project$Update$Auth$UpdateRegisterMessage))
										]),
									_List_Nil)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									form.c$ ? 'Close' : 'Cancel')
								])),
							form.c$ ? $elm$html$Html$text('') : A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-primary'),
									$elm$html$Html$Attributes$classList(
									_List_fromArray(
										[
											_Utils_Tuple2('btn-loading', form.e)
										])),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AuthMsg(
										$author$project$Update$Auth$SubmitRegister(serverUrl))),
									$elm$html$Html$Attributes$disabled(form.e)
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Register')
								]))
						]))
				]));
	});
var $author$project$Update$Server$ConfirmRemoveServer = function (a) {
	return {$: 16, a: a};
};
var $author$project$Model$defaultServerUrl = 'https://neper.fly.dev';
var $author$project$View$Dialog$Server$viewRemoveServerDialog = function (serverUrl) {
	var isDefaultServer = _Utils_eq(serverUrl, $author$project$Model$defaultServerUrl);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('confirm-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('!')
					])),
				A2(
				$elm$html$Html$h2,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Remove Server?')
					])),
				A2(
				$elm$html$Html$p,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__message')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Are you sure you want to remove this server? This action cannot be undone.')
					])),
				isDefaultServer ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__warning')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__warning-icon')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('⚠')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__warning-text')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('This is the official free Neper server hosted for everyone. You can re-add it later from the Add Server dialog.')
							]))
					])) : $elm$html$Html$text(''),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__actions')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-danger'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg(
									$author$project$Update$Server$ConfirmRemoveServer(serverUrl)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Remove')
							]))
					]))
			]));
};
var $author$project$Update$Rules$SubmitRules = {$: 29};
var $author$project$Update$Rules$UpdateRulesAcceleratedBbsPlay = function (a) {
	return {$: 7, a: a};
};
var $author$project$Update$Rules$UpdateRulesComputerPlayersFormAlliances = function (a) {
	return {$: 9, a: a};
};
var $author$project$Update$Rules$UpdateRulesGalaxyClumping = function (a) {
	return {$: 11, a: a};
};
var $author$project$Update$Rules$UpdateRulesMaximumMinerals = function (a) {
	return {$: 5, a: a};
};
var $author$project$Update$Rules$UpdateRulesNoRandomEvents = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Rules$UpdateRulesPublicPlayerScores = function (a) {
	return {$: 10, a: a};
};
var $author$project$Update$Rules$UpdateRulesSlowerTechAdvances = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcAttainTechInFields = function (a) {
	return {$: 14, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcAttainTechInFieldsFieldsValue = function (a) {
	return {$: 16, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcAttainTechInFieldsTechValue = function (a) {
	return {$: 15, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcExceedNextPlayerScoreBy = function (a) {
	return {$: 19, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcExceedNextPlayerScoreByValue = function (a) {
	return {$: 20, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcExceedScoreOf = function (a) {
	return {$: 17, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcExceedScoreOfValue = function (a) {
	return {$: 18, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcHasProductionCapacityOf = function (a) {
	return {$: 21, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcHasProductionCapacityOfValue = function (a) {
	return {$: 22, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcHaveHighestScoreAfterYears = function (a) {
	return {$: 25, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcHaveHighestScoreAfterYearsValue = function (a) {
	return {$: 26, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcMinYearsBeforeWinner = function (a) {
	return {$: 28, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcOwnsCapitalShips = function (a) {
	return {$: 23, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcOwnsCapitalShipsValue = function (a) {
	return {$: 24, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcOwnsPercentOfPlanets = function (a) {
	return {$: 12, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcOwnsPercentOfPlanetsValue = function (a) {
	return {$: 13, a: a};
};
var $author$project$Update$Rules$UpdateRulesVcWinnerMustMeet = function (a) {
	return {$: 27, a: a};
};
var $author$project$Update$Rules$UpdateRulesDensity = function (a) {
	return {$: 3, a: a};
};
var $author$project$Api$Density$all = _List_fromArray(
	[0, 1, 2, 3]);
var $author$project$Api$Density$toString = function (density) {
	switch (density) {
		case 0:
			return 'Sparse';
		case 1:
			return 'Normal';
		case 2:
			return 'Dense';
		default:
			return 'Packed';
	}
};
var $author$project$View$Dialog$Rules$viewDensitySelect = F2(
	function (isEditable, currentValue) {
		var options = A2(
			$elm$core$List$map,
			function (d) {
				return _Utils_Tuple2(
					d,
					$author$project$Api$Density$toString(d));
			},
			$author$project$Api$Density$all);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__field')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__label')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Density')
						])),
					isEditable ? A2(
					$elm$html$Html$select,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__select'),
							$elm$html$Html$Events$onInput(
							function (s) {
								var _v0 = A2(
									$elm$core$Maybe$andThen,
									$author$project$Api$Density$fromInt,
									$elm$core$String$toInt(s));
								if (!_v0.$) {
									var d = _v0.a;
									return $author$project$Msg$RulesMsg(
										$author$project$Update$Rules$UpdateRulesDensity(d));
								} else {
									return $author$project$Msg$RulesMsg(
										$author$project$Update$Rules$UpdateRulesDensity(currentValue));
								}
							})
						]),
					A2(
						$elm$core$List$map,
						function (_v1) {
							var val = _v1.a;
							var txt = _v1.b;
							return A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value(
										$elm$core$String$fromInt(
											$author$project$Api$Density$toInt(val))),
										$elm$html$Html$Attributes$selected(
										_Utils_eq(val, currentValue))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(txt)
									]));
						},
						options)) : A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__value')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Api$Density$toString(currentValue))
						]))
				]));
	});
var $elm$html$Html$Events$targetChecked = A2(
	$elm$json$Json$Decode$at,
	_List_fromArray(
		['target', 'checked']),
	$elm$json$Json$Decode$bool);
var $elm$html$Html$Events$onCheck = function (tagger) {
	return A2(
		$elm$html$Html$Events$on,
		'change',
		A2($elm$json$Json$Decode$map, tagger, $elm$html$Html$Events$targetChecked));
};
var $author$project$View$Dialog$Rules$viewRulesCheckbox = F5(
	function (isEditable, labelText, description, currentValue, toMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__field rules-dialog__field--checkbox')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__checkbox-label')
						]),
					_List_fromArray(
						[
							isEditable ? A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('checkbox'),
									$elm$html$Html$Attributes$checked(currentValue),
									$elm$html$Html$Events$onCheck(toMsg)
								]),
							_List_Nil) : A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__checkbox-indicator')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									currentValue ? '[x]' : '[ ]')
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__checkbox-text')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(labelText)
								]))
						])),
					(!$elm$core$String$isEmpty(description)) ? A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__field-description')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(description)
						])) : $elm$html$Html$text('')
				]));
	});
var $author$project$View$Dialog$Rules$viewRulesSection = F2(
	function (title, content) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__section')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__section-title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(title)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__section-content')
						]),
					content)
				]));
	});
var $author$project$View$Dialog$Rules$viewRulesVictoryCondition = F7(
	function (isEditable, prefix, enabled, valueStr, suffix, toggleMsg, valueMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__field rules-dialog__field--victory')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__checkbox-label')
						]),
					_List_fromArray(
						[
							isEditable ? A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('checkbox'),
									$elm$html$Html$Attributes$checked(enabled),
									$elm$html$Html$Events$onCheck(toggleMsg)
								]),
							_List_Nil) : A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__checkbox-indicator')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									enabled ? '[x]' : '[ ]')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(prefix + ' ')
								])),
							isEditable ? A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('number'),
									$elm$html$Html$Attributes$class('rules-dialog__input rules-dialog__input--inline'),
									$elm$html$Html$Attributes$value(valueStr),
									$elm$html$Html$Events$onInput(valueMsg),
									$elm$html$Html$Attributes$disabled(!enabled)
								]),
							_List_Nil) : A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__value rules-dialog__value--inline')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(valueStr)
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(' ' + suffix)
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Rules$viewRulesVictoryConditionTech = F8(
	function (isEditable, prefix, enabled, techValueStr, fieldsValueStr, toggleMsg, techMsg, fieldsMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__field rules-dialog__field--victory')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__checkbox-label')
						]),
					_List_fromArray(
						[
							isEditable ? A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('checkbox'),
									$elm$html$Html$Attributes$checked(enabled),
									$elm$html$Html$Events$onCheck(toggleMsg)
								]),
							_List_Nil) : A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__checkbox-indicator')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									enabled ? '[x]' : '[ ]')
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(prefix + ' ')
								])),
							isEditable ? A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('number'),
									$elm$html$Html$Attributes$class('rules-dialog__input rules-dialog__input--inline'),
									$elm$html$Html$Attributes$value(techValueStr),
									$elm$html$Html$Events$onInput(techMsg),
									$elm$html$Html$Attributes$disabled(!enabled)
								]),
							_List_Nil) : A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__value rules-dialog__value--inline')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(techValueStr)
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(' in ')
								])),
							isEditable ? A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('number'),
									$elm$html$Html$Attributes$class('rules-dialog__input rules-dialog__input--inline'),
									$elm$html$Html$Attributes$value(fieldsValueStr),
									$elm$html$Html$Events$onInput(fieldsMsg),
									$elm$html$Html$Attributes$disabled(!enabled)
								]),
							_List_Nil) : A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('rules-dialog__value rules-dialog__value--inline')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(fieldsValueStr)
								])),
							A2(
							$elm$html$Html$span,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(' fields')
								]))
						]))
				]));
	});
var $author$project$Update$Rules$UpdateRulesStartingDistance = function (a) {
	return {$: 4, a: a};
};
var $author$project$Api$StartingDistance$all = _List_fromArray(
	[0, 1, 2, 3]);
var $author$project$Api$StartingDistance$toString = function (distance) {
	switch (distance) {
		case 0:
			return 'Close';
		case 1:
			return 'Moderate';
		case 2:
			return 'Farther';
		default:
			return 'Distant';
	}
};
var $author$project$View$Dialog$Rules$viewStartingDistanceSelect = F2(
	function (isEditable, currentValue) {
		var options = A2(
			$elm$core$List$map,
			function (d) {
				return _Utils_Tuple2(
					d,
					$author$project$Api$StartingDistance$toString(d));
			},
			$author$project$Api$StartingDistance$all);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__field')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__label')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Starting Distance')
						])),
					isEditable ? A2(
					$elm$html$Html$select,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__select'),
							$elm$html$Html$Events$onInput(
							function (s) {
								var _v0 = A2(
									$elm$core$Maybe$andThen,
									$author$project$Api$StartingDistance$fromInt,
									$elm$core$String$toInt(s));
								if (!_v0.$) {
									var d = _v0.a;
									return $author$project$Msg$RulesMsg(
										$author$project$Update$Rules$UpdateRulesStartingDistance(d));
								} else {
									return $author$project$Msg$RulesMsg(
										$author$project$Update$Rules$UpdateRulesStartingDistance(currentValue));
								}
							})
						]),
					A2(
						$elm$core$List$map,
						function (_v1) {
							var val = _v1.a;
							var txt = _v1.b;
							return A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value(
										$elm$core$String$fromInt(
											$author$project$Api$StartingDistance$toInt(val))),
										$elm$html$Html$Attributes$selected(
										_Utils_eq(val, currentValue))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(txt)
									]));
						},
						options)) : A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__value')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Api$StartingDistance$toString(currentValue))
						]))
				]));
	});
var $author$project$Update$Rules$UpdateRulesUniverseSize = function (a) {
	return {$: 2, a: a};
};
var $author$project$Api$UniverseSize$all = _List_fromArray(
	[0, 1, 2, 3, 4]);
var $author$project$Api$UniverseSize$toString = function (size) {
	switch (size) {
		case 0:
			return 'Tiny (400 ly)';
		case 1:
			return 'Small (800 ly)';
		case 2:
			return 'Medium (1200 ly)';
		case 3:
			return 'Large (1600 ly)';
		default:
			return 'Huge (2000 ly)';
	}
};
var $author$project$View$Dialog$Rules$viewUniverseSizeSelect = F2(
	function (isEditable, currentValue) {
		var options = A2(
			$elm$core$List$map,
			function (s) {
				return _Utils_Tuple2(
					s,
					$author$project$Api$UniverseSize$toString(s));
			},
			$author$project$Api$UniverseSize$all);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('rules-dialog__field')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__label')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Universe Size')
						])),
					isEditable ? A2(
					$elm$html$Html$select,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__select'),
							$elm$html$Html$Events$onInput(
							function (s) {
								var _v0 = A2(
									$elm$core$Maybe$andThen,
									$author$project$Api$UniverseSize$fromInt,
									$elm$core$String$toInt(s));
								if (!_v0.$) {
									var size = _v0.a;
									return $author$project$Msg$RulesMsg(
										$author$project$Update$Rules$UpdateRulesUniverseSize(size));
								} else {
									return $author$project$Msg$RulesMsg(
										$author$project$Update$Rules$UpdateRulesUniverseSize(currentValue));
								}
							})
						]),
					A2(
						$elm$core$List$map,
						function (_v1) {
							var val = _v1.a;
							var txt = _v1.b;
							return A2(
								$elm$html$Html$option,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$value(
										$elm$core$String$fromInt(
											$author$project$Api$UniverseSize$toInt(val))),
										$elm$html$Html$Attributes$selected(
										_Utils_eq(val, currentValue))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(txt)
									]));
						},
						options)) : A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('rules-dialog__value')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Api$UniverseSize$toString(currentValue))
						]))
				]));
	});
var $author$project$View$Dialog$Rules$viewRulesDialog = function (form) {
	var r = form.fd;
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('rules-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								form.ei ? 'Configure Game Rules' : 'Game Rules')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('x')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body rules-dialog__body')
					]),
				_List_fromArray(
					[
						$author$project$View$Helpers$viewFormError(form.dN),
						form.R ? A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('loading')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('spinner')
									]),
								_List_Nil),
								$elm$html$Html$text('Loading rules...')
							])) : A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('rules-dialog__content')
							]),
						_List_fromArray(
							[
								A2(
								$author$project$View$Dialog$Rules$viewRulesSection,
								'Universe Settings',
								_List_fromArray(
									[
										A2($author$project$View$Dialog$Rules$viewUniverseSizeSelect, form.ei, r.fK),
										A2($author$project$View$Dialog$Rules$viewDensitySelect, form.ei, r.dz),
										A2($author$project$View$Dialog$Rules$viewStartingDistanceSelect, form.ei, r.fw)
									])),
								A2(
								$author$project$View$Dialog$Rules$viewRulesSection,
								'Game Options',
								_List_fromArray(
									[
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'Maximum Minerals',
										'Start with maximum mineral concentrations',
										r.eq,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesMaximumMinerals)),
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'Slower Tech Advances',
										'Technology costs 2x more to research',
										r.fv,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesSlowerTechAdvances)),
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'Accelerated BBS Play',
										'Faster game progression for play-by-post',
										r.dg,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesAcceleratedBbsPlay)),
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'No Random Events',
										'Disable mystery traders, comets, etc.',
										r.eC,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesNoRandomEvents)),
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'Computer Players Form Alliances',
										'AI players can ally with each other',
										r.dv,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesComputerPlayersFormAlliances)),
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'Public Player Scores',
										'All players can see everyone\'s scores',
										r.eX,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesPublicPlayerScores)),
										A5(
										$author$project$View$Dialog$Rules$viewRulesCheckbox,
										form.ei,
										'Galaxy Clumping',
										'Stars cluster together in the galaxy',
										r.dY,
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesGalaxyClumping))
									])),
								A2(
								$author$project$View$Dialog$Rules$viewRulesSection,
								'Victory Conditions',
								_List_fromArray(
									[
										A7(
										$author$project$View$Dialog$Rules$viewRulesVictoryCondition,
										form.ei,
										'Owns',
										r.f4,
										$elm$core$String$fromInt(r.f5),
										'% of all planets',
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcOwnsPercentOfPlanets),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcOwnsPercentOfPlanetsValue)),
										A8(
										$author$project$View$Dialog$Rules$viewRulesVictoryConditionTech,
										form.ei,
										'Attain tech level',
										r.fS,
										$elm$core$String$fromInt(r.fU),
										$elm$core$String$fromInt(r.fT),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcAttainTechInFields),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcAttainTechInFieldsTechValue),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcAttainTechInFieldsFieldsValue)),
										A7(
										$author$project$View$Dialog$Rules$viewRulesVictoryCondition,
										form.ei,
										'Exceed score of',
										r.fX,
										$elm$core$String$fromInt(r.fY),
										'',
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcExceedScoreOf),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcExceedScoreOfValue)),
										A7(
										$author$project$View$Dialog$Rules$viewRulesVictoryCondition,
										form.ei,
										'Exceed second place score by',
										r.fV,
										$elm$core$String$fromInt(r.fW),
										'%',
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcExceedNextPlayerScoreBy),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcExceedNextPlayerScoreByValue)),
										A7(
										$author$project$View$Dialog$Rules$viewRulesVictoryCondition,
										form.ei,
										'Production capacity of',
										r.fZ,
										$elm$core$String$fromInt(r.f_),
										'k resources',
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcHasProductionCapacityOf),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcHasProductionCapacityOfValue)),
										A7(
										$author$project$View$Dialog$Rules$viewRulesVictoryCondition,
										form.ei,
										'Owns',
										r.f2,
										$elm$core$String$fromInt(r.f3),
										'capital ships',
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcOwnsCapitalShips),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcOwnsCapitalShipsValue)),
										A7(
										$author$project$View$Dialog$Rules$viewRulesVictoryCondition,
										form.ei,
										'Highest score after',
										r.f$,
										$elm$core$String$fromInt(r.f0),
										'years',
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcHaveHighestScoreAfterYears),
										A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcHaveHighestScoreAfterYearsValue))
									])),
								A2(
								$author$project$View$Dialog$Rules$viewRulesSection,
								'Victory Requirements',
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('rules-dialog__field')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$label,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('rules-dialog__label')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Winner must meet')
													])),
												form.ei ? A2(
												$elm$html$Html$input,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$type_('number'),
														$elm$html$Html$Attributes$class('rules-dialog__input rules-dialog__input--small'),
														$elm$html$Html$Attributes$value(
														$elm$core$String$fromInt(r.f6)),
														$elm$html$Html$Attributes$min('0'),
														$elm$html$Html$Attributes$max('7'),
														$elm$html$Html$Events$onInput(
														A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcWinnerMustMeet))
													]),
												_List_Nil) : A2(
												$elm$html$Html$span,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('rules-dialog__value')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														$elm$core$String$fromInt(r.f6))
													])),
												A2(
												$elm$html$Html$span,
												_List_Nil,
												_List_fromArray(
													[
														$elm$html$Html$text(' of the above conditions')
													]))
											])),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('rules-dialog__field')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$label,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('rules-dialog__label')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Minimum years before winner declared')
													])),
												form.ei ? A2(
												$elm$html$Html$input,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$type_('number'),
														$elm$html$Html$Attributes$class('rules-dialog__input rules-dialog__input--small'),
														$elm$html$Html$Attributes$value(
														$elm$core$String$fromInt(r.f1)),
														$elm$html$Html$Attributes$min('30'),
														$elm$html$Html$Attributes$max('500'),
														$elm$html$Html$Events$onInput(
														A2($elm$core$Basics$composeL, $author$project$Msg$RulesMsg, $author$project$Update$Rules$UpdateRulesVcMinYearsBeforeWinner))
													]),
												_List_Nil) : A2(
												$elm$html$Html$span,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('rules-dialog__value')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														$elm$core$String$fromInt(r.f1))
													]))
											]))
									]))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								form.ei ? 'Cancel' : 'Close')
							])),
						form.ei ? A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-primary'),
								$elm$html$Html$Attributes$disabled(form.e),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$RulesMsg($author$project$Update$Rules$SubmitRules))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								form.e ? 'Saving...' : 'Save Rules')
							])) : $elm$html$Html$text('')
					]))
			]));
};
var $author$project$Update$Sessions$DownloadSessionBackup = function (a) {
	return {$: 29, a: a};
};
var $author$project$View$Dialog$SessionBackup$viewSessionBackupDialog = function (sessionId) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('confirm-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('!')
					])),
				A2(
				$elm$html$Html$h2,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Download Backup?')
					])),
				A2(
				$elm$html$Html$p,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__message')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('This backup contains the game files of all players. If you continue, all players will be informed that you accessed them: they get a message, and it stays visible in the game page.')
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirm-dialog__actions')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-danger'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionsMsg(
									$author$project$Update$Sessions$DownloadSessionBackup(sessionId)))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Download and Inform Players')
							]))
					]))
			]));
};
var $author$project$Update$Settings$CheckNtvdmSupport = {$: 12};
var $author$project$Update$Settings$CheckWineInstall = {$: 10};
var $author$project$Update$UI$RequestEnableBrowserStars = function (a) {
	return {$: 6, a: a};
};
var $author$project$Update$Settings$SelectServersDir = {$: 1};
var $author$project$Update$Settings$SelectWinePrefixesDir = {$: 8};
var $author$project$Update$Settings$SetAutoDownloadStars = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Settings$SetUseWine = function (a) {
	return {$: 6, a: a};
};
var $elm$core$Basics$ge = _Utils_ge;
var $author$project$Update$UI$CancelEnableBrowserStars = {$: 8};
var $author$project$Update$UI$ConfirmEnableBrowserStars = {$: 7};
var $elm$html$Html$li = _VirtualDom_node('li');
var $elm$html$Html$ul = _VirtualDom_node('ul');
var $author$project$View$Dialog$Settings$viewBrowserStarsConfirmation = function (show) {
	return show ? A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('confirmation-overlay')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('confirmation-dialog')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('confirmation-dialog__header')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$h3,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('Enable Browser Stars!?')
									]))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('confirmation-dialog__body')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$p,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('confirmation-dialog__warning')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Do NOT mix Stars! in the browser with another Stars! executable to manipulate your files or you risk file corruptions.')
									])),
								A2(
								$elm$html$Html$p,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text('When this feature is enabled:')
									])),
								A2(
								$elm$html$Html$ul,
								_List_Nil,
								_List_fromArray(
									[
										A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('The \"Run Stars!\" button will be disabled')
											])),
										A2(
										$elm$html$Html$li,
										_List_Nil,
										_List_fromArray(
											[
												$elm$html$Html$text('A \"Launch in Browser\" button will appear instead')
											]))
									]))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('confirmation-dialog__footer')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn--secondary'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$UIMsg($author$project$Update$UI$CancelEnableBrowserStars))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Cancel')
									])),
								A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn--primary'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$UIMsg($author$project$Update$UI$ConfirmEnableBrowserStars))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Enable')
									]))
							]))
					]))
			])) : $elm$html$Html$text('');
};
var $elm$html$Html$a = _VirtualDom_node('a');
var $elm$html$Html$Attributes$href = function (url) {
	return A2(
		$elm$html$Html$Attributes$stringProperty,
		'href',
		_VirtualDom_noJavaScriptUri(url));
};
var $elm$html$Html$Attributes$target = $elm$html$Html$Attributes$stringProperty('target');
var $author$project$View$Dialog$Settings$viewNtvdmStatus = function (maybeResult) {
	if (!maybeResult.$) {
		var result = maybeResult.a;
		return result.dl ? A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--valid')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(result.bU)
				])) : A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--invalid')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(result.bU),
					function () {
					var _v1 = result.d5;
					if (!_v1.$) {
						var url = _v1.a;
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('settings-dialog__help-link')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$a,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$href(url),
											$elm$html$Html$Attributes$target('_blank')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Download OTVDM nightly build')
										]))
								]));
					} else {
						return $elm$html$Html$text('');
					}
				}()
				]));
	} else {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--not-checked')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Not checked')
				]));
	}
};
var $author$project$View$Dialog$Settings$viewWineStatus = F2(
	function (isValid, maybeMessage) {
		if (!maybeMessage.$) {
			var message = maybeMessage.a;
			return isValid ? A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--valid')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(message)
					])) : A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--invalid')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(message)
					]));
		} else {
			return isValid ? A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--valid')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Validated')
					])) : A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('settings-dialog__wine-status settings-dialog__wine-status--not-checked')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Not checked')
					]));
		}
	});
var $author$project$View$Dialog$Settings$viewSettingsDialog = F6(
	function (maybeSettings, wineCheckInProgress, wineCheckMessage, ntvdmCheckInProgress, ntvdmCheckResult, confirmingBrowserStars) {
		var zoomLevel = A2(
			$elm$core$Maybe$withDefault,
			100,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.gd;
				},
				maybeSettings));
		var winePrefixesDir = A2(
			$elm$core$Maybe$withDefault,
			'~/.config/astrum/wine_prefixes',
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.f9;
				},
				maybeSettings));
		var validWineInstall = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.fR;
				},
				maybeSettings));
		var useWine = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.fN;
				},
				maybeSettings));
		var serversDir = A2(
			$elm$core$Maybe$withDefault,
			'Loading...',
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.fi;
				},
				maybeSettings));
		var enableBrowserStars = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.dL;
				},
				maybeSettings));
		var autoDownloadStars = A2(
			$elm$core$Maybe$withDefault,
			true,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.dk;
				},
				maybeSettings));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('settings-dialog')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Settings')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('\u00D7')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('settings-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Display')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__label')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(
													'Zoom Level: ' + ($elm$core$String$fromInt(zoomLevel) + '%'))
												])),
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__zoom-row')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary btn--small'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$UIMsg($author$project$Update$UI$ZoomOut)),
															$elm$html$Html$Attributes$disabled(zoomLevel <= 50)
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('-')
														])),
													A2(
													$elm$html$Html$div,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('settings-dialog__zoom-bar')
														]),
													_List_fromArray(
														[
															A2(
															$elm$html$Html$div,
															_List_fromArray(
																[
																	$elm$html$Html$Attributes$class('settings-dialog__zoom-fill'),
																	A2(
																	$elm$html$Html$Attributes$style,
																	'width',
																	$elm$core$String$fromFloat(((zoomLevel - 50) / 150) * 100) + '%')
																]),
															_List_Nil)
														])),
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary btn--small'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$UIMsg($author$project$Update$UI$ZoomIn)),
															$elm$html$Html$Attributes$disabled(zoomLevel >= 200)
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('+')
														])),
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary btn--small'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$UIMsg($author$project$Update$UI$ZoomReset))
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('Reset')
														]))
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Shortcuts: Ctrl+Plus/Minus, Ctrl+Scroll, or Ctrl+0 to reset.')
												]))
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('settings-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Game Files')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__label')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Servers Directory')
												])),
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__path-row')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$span,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('settings-dialog__path')
														]),
													_List_fromArray(
														[
															$elm$html$Html$text(serversDir)
														])),
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary btn--small'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$SettingsMsg($author$project$Update$Settings$SelectServersDir))
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('Change...')
														]))
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Game files for each session are stored in subdirectories under this folder.')
												]))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__checkbox-label')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$input,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$type_('checkbox'),
															$elm$html$Html$Attributes$checked(autoDownloadStars),
															$elm$html$Html$Events$onCheck(
															A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$SetAutoDownloadStars))
														]),
													_List_Nil),
													$elm$html$Html$text('Auto download Stars.exe')
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Automatically download Stars.exe from the server to each session directory.')
												]))
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('settings-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Wine (Linux)')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__checkbox-label')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$input,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$type_('checkbox'),
															$elm$html$Html$Attributes$checked(useWine),
															$elm$html$Html$Events$onCheck(
															A2($elm$core$Basics$composeL, $author$project$Msg$SettingsMsg, $author$project$Update$Settings$SetUseWine))
														]),
													_List_Nil),
													$elm$html$Html$text('Use Wine to launch Stars!')
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Enable this on Linux to run Stars! through Wine.')
												]))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__label')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Wine Prefixes Directory')
												])),
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__path-row')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$span,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('settings-dialog__path')
														]),
													_List_fromArray(
														[
															$elm$html$Html$text(winePrefixesDir)
														])),
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary btn--small'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$SettingsMsg($author$project$Update$Settings$SelectWinePrefixesDir)),
															$elm$html$Html$Attributes$disabled(!useWine)
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('Change...')
														]))
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Directory containing per-server Wine prefixes. Each server gets its own prefix for separate serial keys.')
												]))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__wine-check-row')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$SettingsMsg($author$project$Update$Settings$CheckWineInstall)),
															$elm$html$Html$Attributes$disabled((!useWine) || wineCheckInProgress)
														]),
													_List_fromArray(
														[
															$elm$html$Html$text(
															wineCheckInProgress ? 'Checking...' : 'Check Wine Installation')
														])),
													A2($author$project$View$Dialog$Settings$viewWineStatus, validWineInstall, wineCheckMessage)
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Verifies that 32-bit Wine is properly installed and working.')
												]))
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('settings-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('16-bit Support (Windows)')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Stars! is a 16-bit application. 64-bit Windows requires OTVDM (winevdm) to run 16-bit programs. 32-bit Windows uses native NTVDM.')
												]))
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__wine-check-row')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--secondary'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$SettingsMsg($author$project$Update$Settings$CheckNtvdmSupport)),
															$elm$html$Html$Attributes$disabled(ntvdmCheckInProgress)
														]),
													_List_fromArray(
														[
															$elm$html$Html$text(
															ntvdmCheckInProgress ? 'Checking...' : 'Check 16-bit Support')
														])),
													$author$project$View$Dialog$Settings$viewNtvdmStatus(ntvdmCheckResult)
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Checks for OTVDM (64-bit) or NTVDM (32-bit) to run Stars!.')
												]))
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('settings-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$h3,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__section-title')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Experimental')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('settings-dialog__field')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$label,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__checkbox-label')
												]),
											_List_fromArray(
												[
													A2(
													$elm$html$Html$input,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$type_('checkbox'),
															$elm$html$Html$Attributes$checked(enableBrowserStars),
															$elm$html$Html$Events$onCheck(
															A2($elm$core$Basics$composeL, $author$project$Msg$UIMsg, $author$project$Update$UI$RequestEnableBrowserStars))
														]),
													_List_Nil),
													$elm$html$Html$text('Enable Stars! in Browser')
												])),
											A2(
											$elm$html$Html$p,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('settings-dialog__hint settings-dialog__hint--warning')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Run Stars! directly in your browser using DOSBox emulation. This is experimental and should not be mixed with the native Stars! executable.')
												]))
										]))
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Close')
								]))
						])),
					$author$project$View$Dialog$Settings$viewBrowserStarsConfirmation(confirmingBrowserStars)
				]));
	});
var $author$project$Model$FromSetupRaceDialog = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$Races$SubmitSetupRace = {$: 10};
var $author$project$Update$Races$UploadAndSetRace = {$: 12};
var $author$project$Update$Races$SelectRaceForSession = function (a) {
	return {$: 9, a: a};
};
var $author$project$View$Dialog$Races$viewSetupRaceOption = F2(
	function (selectedRaceId, race) {
		var isSelected = _Utils_eq(
			selectedRaceId,
			$elm$core$Maybe$Just(race.d9));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('setup-race-dialog__race'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('is-selected', isSelected)
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$RacesMsg(
						$author$project$Update$Races$SelectRaceForSession(race.d9)))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('setup-race-dialog__race-name')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(race.ez)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('setup-race-dialog__race-singular')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Singular: ' + race.eA)
						]))
				]));
	});
var $author$project$View$Dialog$Races$viewSetupRaceDialog = F2(
	function (form, races) {
		return A2(
			$elm$html$Html$div,
			_List_Nil,
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Setup My Race')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							$author$project$View$Helpers$viewFormError(form.dN),
							A2(
							$elm$html$Html$p,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('setup-race-dialog__description')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Select a race from your profile to use in this session, or upload a new one.')
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('setup-race-dialog__actions')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn-primary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$RaceBuilderMsg(
												$author$project$Update$RaceBuilder$OpenRaceBuilder(
													$author$project$Model$FromSetupRaceDialog(form.fk))))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Create New Race')
										])),
									A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn-secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$RacesMsg($author$project$Update$Races$UploadAndSetRace))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Upload Race')
										]))
								])),
							$elm$core$List$isEmpty(races) ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('setup-race-dialog__empty')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('No races in your profile. Upload a race file to get started.')
								])) : A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('setup-race-dialog__list')
								]),
							A2(
								$elm$core$List$map,
								$author$project$View$Dialog$Races$viewSetupRaceOption(form.cD),
								races))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-primary'),
									$elm$html$Html$Attributes$disabled(
									_Utils_eq(form.cD, $elm$core$Maybe$Nothing) || form.e),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$RacesMsg($author$project$Update$Races$SubmitSetupRace))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									form.e ? 'Setting up...' : 'Use This Race')
								]))
						]))
				]));
	});
var $author$project$Update$Admin$SubmitSwitchToAI = {$: 47};
var $author$project$Api$AIType$AR = 5;
var $author$project$Api$AIType$CA = 3;
var $author$project$Api$AIType$IS = 2;
var $author$project$Api$AIType$PP = 4;
var $author$project$Api$AIType$SS = 1;
var $author$project$Api$AIType$allTypes = _List_fromArray(
	[0, 1, 2, 3, 4, 5]);
var $elm$html$Html$strong = _VirtualDom_node('strong');
var $author$project$Update$Admin$SelectAIType = function (a) {
	return {$: 46, a: a};
};
var $author$project$Api$AIType$toDisplayName = function (aiType) {
	switch (aiType) {
		case 0:
			return 'Hyper Expansion';
		case 1:
			return 'Super Stealth';
		case 2:
			return 'Inner Strength';
		case 3:
			return 'Claim Adjuster';
		case 4:
			return 'Packet Physics';
		default:
			return 'Alternate Reality';
	}
};
var $author$project$Api$AIType$toRaceName = function (aiType) {
	switch (aiType) {
		case 0:
			return 'Robotoids';
		case 1:
			return 'Turindromes';
		case 2:
			return 'Automitrons';
		case 3:
			return 'Rototills';
		case 4:
			return 'Cybertrons';
		default:
			return 'Macinti';
	}
};
var $author$project$View$Dialog$SwitchToAI$viewAITypeRadio = F2(
	function (selectedType, aiType) {
		return A2(
			$elm$html$Html$label,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('ai-type-option')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$input,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$type_('radio'),
							$elm$html$Html$Attributes$name('ai-type'),
							$elm$html$Html$Attributes$checked(
							_Utils_eq(selectedType, aiType)),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$AdminMsg(
								$author$project$Update$Admin$SelectAIType(aiType)))
						]),
					_List_Nil),
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('ai-type-label')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Api$AIType$toDisplayName(aiType) + (' (' + ($author$project$Api$AIType$toRaceName(aiType) + ')')))
						]))
				]));
	});
var $author$project$View$Dialog$SwitchToAI$viewSwitchToAIDialog = function (form) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('switch-to-ai-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Switch to AI Control')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('x')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						$author$project$View$Helpers$viewFormError(form.dN),
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__description')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Switch '),
								A2(
								$elm$html$Html$strong,
								_List_Nil,
								_List_fromArray(
									[
										$elm$html$Html$text(form.b$)
									])),
								$elm$html$Html$text(' to AI control. Select the AI personality type:')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('form-group')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$label,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('form-label')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('AI Type')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('ai-type-list')
									]),
								A2(
									$elm$core$List$map,
									$author$project$View$Dialog$SwitchToAI$viewAITypeRadio(form.cA),
									$author$project$Api$AIType$allTypes))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-primary'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('btn-loading', form.e)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$SubmitSwitchToAI)),
								$elm$html$Html$Attributes$disabled(form.e)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Switch to AI')
							]))
					]))
			]));
};
var $author$project$Update$TurnFiles$OpenGameDir = function (a) {
	return {$: 3, a: a};
};
var $author$project$Update$MapViewer$OpenMapViewer = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $author$project$View$Dialog$TurnFiles$base64ToRealSize = function (base64Length) {
	return ((base64Length * 3) / 4) | 0;
};
var $elm$core$Basics$pow = _Basics_pow;
var $elm$core$Basics$round = _Basics_round;
var $author$project$View$Dialog$TurnFiles$roundTo = F2(
	function (decimals, value) {
		var factor = A2($elm$core$Basics$pow, 10, decimals);
		return $elm$core$Basics$round(value * factor) / factor;
	});
var $author$project$View$Dialog$TurnFiles$formatFileSize = function (bytes) {
	return (bytes < 1024) ? ($elm$core$String$fromInt(bytes) + ' B') : ((_Utils_cmp(bytes, 1024 * 1024) < 0) ? ($elm$core$String$fromFloat(
		A2($author$project$View$Dialog$TurnFiles$roundTo, 1, bytes / 1024)) + ' KB') : ($elm$core$String$fromFloat(
		A2($author$project$View$Dialog$TurnFiles$roundTo, 1, bytes / (1024 * 1024))) + ' MB'));
};
var $author$project$View$Dialog$TurnFiles$viewPlayerOrderStatus = function (player) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('turn-files-dialog__order-row'),
				$elm$html$Html$Attributes$classList(
				_List_fromArray(
					[
						_Utils_Tuple2('turn-files-dialog__order-row--submitted', player.fx),
						_Utils_Tuple2('turn-files-dialog__order-row--pending', !player.fx)
					]))
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('turn-files-dialog__order-number')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						$elm$core$String$fromInt(player.eS + 1))
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('turn-files-dialog__order-name')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						player.eg ? (player.b$ + ' (Bot)') : player.b$)
					])),
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('turn-files-dialog__order-status')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(
						player.fx ? 'Submitted' : 'Pending')
					]))
			]));
};
var $author$project$View$Dialog$TurnFiles$viewTurnFilesDialog = F2(
	function (form, hasConflict) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('turn-files-dialog')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									'Year ' + $elm$core$String$fromInt(form.df))
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('dialog__close'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('x')
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__body')
						]),
					_List_fromArray(
						[
							$author$project$View$Helpers$viewFormError(form.dN),
							hasConflict ? A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('turn-files-dialog__conflict-warning')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Warning: Local order file was modified after upload. This may indicate a problem.')
								])) : $elm$html$Html$text(''),
							function () {
							var _v0 = form.b6;
							if (!_v0.$) {
								var ordersStatus = _v0.a;
								return A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('turn-files-dialog__section')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$h3,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('turn-files-dialog__section-title')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Orders Status')
												])),
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('turn-files-dialog__orders')
												]),
											A2($elm$core$List$map, $author$project$View$Dialog$TurnFiles$viewPlayerOrderStatus, ordersStatus.eT))
										]));
							} else {
								return form.bM ? A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('turn-files-dialog__section')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$h3,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('turn-files-dialog__section-title')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Orders Status')
												])),
											A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('turn-files-dialog__loading')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Loading orders status...')
												]))
										])) : $elm$html$Html$text('');
							}
						}(),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('turn-files-dialog__section')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('turn-files-dialog__section-header')
										]),
									_List_fromArray(
										[
											A2(
											$elm$html$Html$h3,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('turn-files-dialog__section-title')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Turn Files')
												])),
											A2(
											$elm$html$Html$button,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('btn btn--small btn--secondary'),
													$elm$html$Html$Events$onClick(
													$author$project$Msg$TurnFilesMsg(
														$author$project$Update$TurnFiles$OpenGameDir(form.fk))),
													$elm$html$Html$Attributes$title('Open game directory')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Open Directory')
												]))
										])),
									function () {
									if (form.R) {
										return A2(
											$elm$html$Html$div,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('turn-files-dialog__loading')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Loading turn files...')
												]));
									} else {
										var _v1 = form.c6;
										if (!_v1.$) {
											var turnFiles = _v1.a;
											return A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('turn-files-dialog__files')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('turn-files-dialog__file')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('turn-files-dialog__file-label')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Universe File (.xy)')
																	])),
																A2(
																$elm$html$Html$div,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('turn-files-dialog__file-info')
																	]),
																_List_fromArray(
																	[
																		A2(
																		$elm$html$Html$span,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$class('turn-files-dialog__file-size')
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(
																				$author$project$View$Dialog$TurnFiles$formatFileSize(
																					$author$project$View$Dialog$TurnFiles$base64ToRealSize(
																						$elm$core$String$length(turnFiles.fJ))))
																			]))
																	]))
															])),
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('turn-files-dialog__file')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('turn-files-dialog__file-label')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Turn File (.m)')
																	])),
																A2(
																$elm$html$Html$div,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('turn-files-dialog__file-info')
																	]),
																_List_fromArray(
																	[
																		A2(
																		$elm$html$Html$span,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$class('turn-files-dialog__file-size')
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(
																				$author$project$View$Dialog$TurnFiles$formatFileSize(
																					$author$project$View$Dialog$TurnFiles$base64ToRealSize(
																						$elm$core$String$length(turnFiles.fH))))
																			]))
																	]))
															]))
													]));
										} else {
											return A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('turn-files-dialog__empty')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('No turn files available')
													]));
										}
									}
								}()
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog__footer')
						]),
					_List_fromArray(
						[
							function () {
							var _v2 = form.c6;
							if (!_v2.$) {
								return A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$MapViewerMsg(
												A4($author$project$Update$MapViewer$OpenMapViewer, form.fk, form.df, form.ax, form.aw)))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('View Map')
										]));
							} else {
								return $elm$html$Html$text('');
							}
						}(),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Close')
								]))
						]))
				]));
	});
var $author$project$Update$Admin$SubmitUnblockTurn = {$: 55};
var $author$project$Update$Admin$ToggleDiscardOrders = function (a) {
	return {$: 54, a: a};
};
var $elm$html$Html$details = _VirtualDom_node('details');
var $elm$html$Html$summary = _VirtualDom_node('summary');
var $author$project$View$Dialog$UnblockTurn$viewUnlessEmpty = F2(
	function (value, view) {
		return $elm$core$String$isEmpty(value) ? $elm$html$Html$text('') : view(value);
	});
var $author$project$View$Dialog$UnblockTurn$viewAttempt = F2(
	function (discardOrders, attempt) {
		var title_ = function () {
			var _v0 = attempt.eS;
			if (!_v0.$) {
				var playerOrder = _v0.a;
				return A2(
					$elm$html$Html$label,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('unblock-turn-dialog__player')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$input,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$type_('checkbox'),
									$elm$html$Html$Attributes$checked(
									A2($elm$core$Set$member, playerOrder, discardOrders)),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										$author$project$Update$Admin$ToggleDiscardOrders(playerOrder)))
								]),
							_List_Nil),
							$elm$html$Html$text(
							attempt.b$ + (' (player ' + ($elm$core$String$fromInt(playerOrder + 1) + ')')))
						]));
			} else {
				return A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('unblock-turn-dialog__player')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							(attempt.eO === 'no_orders') ? 'Without any orders' : 'With all orders')
						]));
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('unblock-turn-dialog__attempt')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('unblock-turn-dialog__attempt-header')
						]),
					_List_fromArray(
						[
							title_,
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('unblock-turn-dialog__result'),
									$elm$html$Html$Attributes$classList(
									_List_fromArray(
										[
											_Utils_Tuple2('unblock-turn-dialog__result--blocking', attempt.a5)
										]))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									attempt.a5 ? 'Blocking' : 'OK')
								]))
						])),
					A2(
					$author$project$View$Dialog$UnblockTurn$viewUnlessEmpty,
					attempt.dM,
					function (message) {
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('unblock-turn-dialog__message')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Stars! says: ' + message)
								]));
					}),
					A2(
					$author$project$View$Dialog$UnblockTurn$viewUnlessEmpty,
					attempt.dN,
					function (message) {
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('unblock-turn-dialog__message')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(message)
								]));
					}),
					A2(
					$author$project$View$Dialog$UnblockTurn$viewUnlessEmpty,
					attempt.ff,
					function (png) {
						return A2(
							$elm$html$Html$details,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('unblock-turn-dialog__screenshot')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$summary,
									_List_Nil,
									_List_fromArray(
										[
											$elm$html$Html$text('Screenshot')
										])),
									A2(
									$elm$html$Html$img,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$src('data:image/png;base64,' + png),
											$elm$html$Html$Attributes$alt('Screen of Stars! on the server')
										]),
									_List_Nil)
								]));
					})
				]));
	});
var $author$project$View$Dialog$UnblockTurn$viewUnblockTurnDialog = function (form) {
	var retry = $elm$core$Set$isEmpty(form.bl);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('unblock-turn-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'Year ' + ($elm$core$String$fromInt(form.bq.df) + ' is blocked'))
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('x')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						$author$project$View$Helpers$viewFormError(form.dN),
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('unblock-turn-dialog__summary')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(form.bq.fz)
							])),
						A2(
						$elm$html$Html$p,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('unblock-turn-dialog__hint')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Select the players whose orders must be discarded. They will have to submit new orders, the others have nothing to do. Select nobody to try again with the same orders.')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('unblock-turn-dialog__attempts')
							]),
						A2(
							$elm$core$List$map,
							$author$project$View$Dialog$UnblockTurn$viewAttempt(form.bl),
							form.bq.a3))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer dialog__footer--right')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Cancel')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class(
								retry ? 'btn btn-primary' : 'btn btn-danger'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('btn-loading', form.e)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$SubmitUnblockTurn)),
								$elm$html$Html$Attributes$disabled(form.e)
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								retry ? 'Try Again' : 'Discard Orders')
							]))
					]))
			]));
};
var $author$project$Update$Admin$OpenCreateUserDialog = {$: 9};
var $author$project$Update$Admin$SwitchUsersListPane = {$: 22};
var $author$project$Update$Admin$UpdateUsersListFilter = function (a) {
	return {$: 8, a: a};
};
var $author$project$View$Dialog$Users$onEscapeClear = function (currentFilter) {
	return A2(
		$elm$html$Html$Events$stopPropagationOn,
		'keydown',
		A2(
			$elm$json$Json$Decode$andThen,
			function (key) {
				return ((key === 'Escape') && (!$elm$core$String$isEmpty(currentFilter))) ? $elm$json$Json$Decode$succeed(
					_Utils_Tuple2(
						$author$project$Msg$AdminMsg(
							$author$project$Update$Admin$UpdateUsersListFilter('')),
						true)) : $elm$json$Json$Decode$fail('not escape or filter empty');
			},
			A2($elm$json$Json$Decode$field, 'key', $elm$json$Json$Decode$string)));
};
var $elm$core$String$toLower = _String_toLower;
var $author$project$View$Dialog$Users$userMatchesFilter = F2(
	function (query, user) {
		var lowerQuery = $elm$core$String$toLower(query);
		var lowerNickname = $elm$core$String$toLower(user.b$);
		var lowerEmail = $elm$core$String$toLower(user.dK);
		return A2($elm$core$String$contains, lowerQuery, lowerNickname) || A2($elm$core$String$contains, lowerQuery, lowerEmail);
	});
var $author$project$Update$Admin$CancelApproveRegistration = {$: 27};
var $author$project$View$Dialog$Users$viewApproveComplete = function (nickname) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog__result')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__result-icon')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('\u2713')
					])),
				A2(
				$elm$html$Html$h3,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__result-title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Registration Approved: ' + nickname)
					])),
				A2(
				$elm$html$Html$p,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__result-message')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('The user has been notified and their client will automatically update with the new permissions.')
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn--primary'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelApproveRegistration))
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('Done')
					]))
			]));
};
var $author$project$View$Dialog$Users$viewApproveError = F2(
	function (nickname, errorMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__error')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('!')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Approval Failed')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Failed to approve registration for ' + (nickname + ':')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text(errorMsg)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelApproveRegistration))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('OK')
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewApprovingUser = function (nickname) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog__loading')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('spinner')
					]),
				_List_Nil),
				$elm$html$Html$text('Approving registration for ' + (nickname + '...'))
			]));
};
var $author$project$Update$Admin$SubmitApproveRegistration = function (a) {
	return {$: 28, a: a};
};
var $author$project$View$Dialog$Users$viewConfirmApprove = F2(
	function (userId, nickname) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__confirm')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-success')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('\u2713')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Approve Registration?')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Approve the registration request from ' + (nickname + '?')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text('This will create their account and generate an API key.')
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelApproveRegistration))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										$author$project$Update$Admin$SubmitApproveRegistration(userId)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Approve')
								]))
						]))
				]));
	});
var $author$project$Update$Admin$CancelRejectRegistration = {$: 31};
var $author$project$Update$Admin$SubmitRejectRegistration = function (a) {
	return {$: 32, a: a};
};
var $author$project$View$Dialog$Users$viewConfirmReject = F2(
	function (userId, nickname) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__confirm')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('!')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Reject Registration?')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Are you sure you want to reject the registration from ' + (nickname + '?')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text('This action cannot be undone.')
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelRejectRegistration))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--danger'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										$author$project$Update$Admin$SubmitRejectRegistration(userId)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Reject')
								]))
						]))
				]));
	});
var $author$project$Update$Admin$ConfirmApproveRegistration = F2(
	function (a, b) {
		return {$: 26, a: a, b: b};
	});
var $author$project$Update$Admin$ConfirmRejectRegistration = F2(
	function (a, b) {
		return {$: 30, a: a, b: b};
	});
var $author$project$Update$Admin$ViewRegistrationMessage = F3(
	function (a, b, c) {
		return {$: 24, a: a, b: b, c: c};
	});
var $author$project$View$Dialog$Users$viewPendingUserItem = function (user) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog__item')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__user-info')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__nickname')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(user.b$)
							])),
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__email')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(user.dK)
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__actions')
					]),
				_List_fromArray(
					[
						function () {
						var _v0 = user.bU;
						if (!_v0.$) {
							var message = _v0.a;
							return A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('users-list-dialog__message-btn'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg(
											A3($author$project$Update$Admin$ViewRegistrationMessage, user.d9, user.b$, message))),
										$elm$html$Html$Attributes$title('View registration message')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('\uD83D\uDCAC')
									]));
						} else {
							return $elm$html$Html$text('');
						}
					}(),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--primary btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg(
									A2($author$project$Update$Admin$ConfirmApproveRegistration, user.d9, user.b$))),
								$elm$html$Html$Attributes$title('Approve Registration')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Approve')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--danger btn--sm'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg(
									A2($author$project$Update$Admin$ConfirmRejectRegistration, user.d9, user.b$))),
								$elm$html$Html$Attributes$title('Reject Registration')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Reject')
							]))
					]))
			]));
};
var $author$project$Update$Admin$CloseRegistrationMessage = {$: 25};
var $author$project$View$Dialog$Users$viewRegistrationMessage = F3(
	function (userId, nickname, message) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__message-view')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__message-header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h3,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('users-list-dialog__message-title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Message from ' + nickname)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__message-content')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$p,
							_List_Nil,
							_List_fromArray(
								[
									$elm$html$Html$text(message)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__message-actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CloseRegistrationMessage))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Back')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										A2($author$project$Update$Admin$ConfirmApproveRegistration, userId, nickname)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Approve')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--danger'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										A2($author$project$Update$Admin$ConfirmRejectRegistration, userId, nickname)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Reject')
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewRejectError = F2(
	function (nickname, errorMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__error')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('!')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Rejection Failed')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Failed to reject registration for ' + (nickname + ':')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text(errorMsg)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelRejectRegistration))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('OK')
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewRejectingUser = function (nickname) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog__loading')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('spinner')
					]),
				_List_Nil),
				$elm$html$Html$text('Rejecting registration for ' + (nickname + '...'))
			]));
};
var $author$project$View$Dialog$Users$viewPendingPane = function (state) {
	var _v0 = state.cc;
	switch (_v0.$) {
		case 1:
			var userId = _v0.a;
			var nickname = _v0.b;
			var message = _v0.c;
			return A3($author$project$View$Dialog$Users$viewRegistrationMessage, userId, nickname, message);
		case 2:
			var userId = _v0.a;
			var nickname = _v0.b;
			return A2($author$project$View$Dialog$Users$viewConfirmApprove, userId, nickname);
		case 3:
			var nickname = _v0.b;
			return $author$project$View$Dialog$Users$viewApprovingUser(nickname);
		case 4:
			var nickname = _v0.a;
			return $author$project$View$Dialog$Users$viewApproveComplete(nickname);
		case 5:
			var nickname = _v0.a;
			var err = _v0.b;
			return A2($author$project$View$Dialog$Users$viewApproveError, nickname, err);
		case 6:
			var userId = _v0.a;
			var nickname = _v0.b;
			return A2($author$project$View$Dialog$Users$viewConfirmReject, userId, nickname);
		case 7:
			var nickname = _v0.b;
			return $author$project$View$Dialog$Users$viewRejectingUser(nickname);
		case 8:
			var nickname = _v0.a;
			var err = _v0.b;
			return A2($author$project$View$Dialog$Users$viewRejectError, nickname, err);
		default:
			var filteredPending = $elm$core$String$isEmpty(state.bt) ? state.ce : A2(
				$elm$core$List$filter,
				$author$project$View$Dialog$Users$userMatchesFilter(state.bt),
				state.ce);
			return $elm$core$List$isEmpty(state.ce) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__empty')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('No pending registration requests.')
					])) : ($elm$core$List$isEmpty(filteredPending) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__empty')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('No pending registrations match your filter.')
					])) : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__list')
					]),
				A2($elm$core$List$map, $author$project$View$Dialog$Users$viewPendingUserItem, filteredPending)));
	}
};
var $author$project$Update$Admin$CancelDeleteUser = {$: 15};
var $author$project$Update$Admin$SubmitDeleteUser = function (a) {
	return {$: 16, a: a};
};
var $author$project$View$Dialog$Users$viewConfirmDeleteUser = F2(
	function (userId, nickname) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__confirm')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('!')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Delete User?')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Are you sure you want to delete the user ' + (nickname + '?')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text('This action cannot be undone.')
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelDeleteUser))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--danger'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										$author$project$Update$Admin$SubmitDeleteUser(userId)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Delete User')
								]))
						]))
				]));
	});
var $author$project$Update$Admin$CancelResetApikey = {$: 19};
var $author$project$Update$Admin$SubmitResetApikey = function (a) {
	return {$: 20, a: a};
};
var $author$project$View$Dialog$Users$viewConfirmResetApikey = F2(
	function (userId, nickname) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__confirm')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-warning')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('!')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Reset API Key?')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Are you sure you want to reset the API key for ' + (nickname + '?')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text('This action cannot be undone.')
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--secondary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelResetApikey))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Cancel')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--warning'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										$author$project$Update$Admin$SubmitResetApikey(userId)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Reset API Key')
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewDeleteUserError = F2(
	function (nickname, errorMsg) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__error')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__icon is-danger')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('!')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Delete Failed')
						])),
					A2(
					$elm$html$Html$p,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__message')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Failed to delete user ' + (nickname + ':')),
							A2($elm$html$Html$br, _List_Nil, _List_Nil),
							$elm$html$Html$text(errorMsg)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('confirm-dialog__actions')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelDeleteUser))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('OK')
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewDeletingUser = function (nickname) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog__loading')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('spinner')
					]),
				_List_Nil),
				$elm$html$Html$text('Deleting user ' + (nickname + '...'))
			]));
};
var $author$project$View$Dialog$Users$viewResetApikeyComplete = F2(
	function (nickname, newApikey) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__result')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__result-icon')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('\u2713')
						])),
					A2(
					$elm$html$Html$h3,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__result-title')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('New API Key for ' + nickname)
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__result-warning')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Please save this key as the server will not show it again:')
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__result-key')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(newApikey)
						])),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('btn btn--primary'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$AdminMsg($author$project$Update$Admin$CancelResetApikey))
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Done')
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewResettingApikey = function (nickname) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog__loading')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('spinner')
					]),
				_List_Nil),
				$elm$html$Html$text('Resetting API key for ' + (nickname + '...'))
			]));
};
var $author$project$Update$Admin$ConfirmDeleteUser = F2(
	function (a, b) {
		return {$: 14, a: a, b: b};
	});
var $author$project$Update$Admin$ConfirmResetApikey = function (a) {
	return {$: 18, a: a};
};
var $author$project$View$Dialog$Users$viewUserListItem = F2(
	function (currentUserId, user) {
		var isSelf = _Utils_eq(user.d9, currentUserId);
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('users-list-dialog__item')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__user-info')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('users-list-dialog__name-row')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('users-list-dialog__nickname')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(user.b$),
											isSelf ? A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('users-list-dialog__self-badge')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text(' (you)')
												])) : $elm$html$Html$text('')
										])),
									A2(
									$elm$html$Html$div,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('users-list-dialog__badges')
										]),
									_List_fromArray(
										[
											user.ei ? A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('users-list-dialog__badge users-list-dialog__badge--manager')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('Manager')
												])) : $elm$html$Html$text(''),
											function () {
											var _v0 = user.aT;
											switch (_v0) {
												case 0:
													return A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('users-list-dialog__badge users-list-dialog__badge--pending')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('Pending')
															]));
												case 1:
													return A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('users-list-dialog__badge users-list-dialog__badge--active')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('Active')
															]));
												default:
													return A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('users-list-dialog__badge users-list-dialog__badge--inactive')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('Inactive')
															]));
											}
										}()
										]))
								])),
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('users-list-dialog__email')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(user.dK)
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('users-list-dialog__actions')
						]),
					_List_fromArray(
						[
							isSelf ? $elm$html$Html$text('') : A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('users-list-dialog__delete-btn'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										A2($author$project$Update$Admin$ConfirmDeleteUser, user.d9, user.b$))),
									$elm$html$Html$Attributes$title('Delete User')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('\uD83D\uDDD1')
								])),
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('users-list-dialog__reset-btn'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$AdminMsg(
										$author$project$Update$Admin$ConfirmResetApikey(user.d9))),
									$elm$html$Html$Attributes$title('Reset API Key')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('\uD83D\uDD12')
								]))
						]))
				]));
	});
var $author$project$View$Dialog$Users$viewUsersPane = function (state) {
	var _v0 = state.bi;
	switch (_v0.$) {
		case 1:
			var userId = _v0.a;
			var nickname = _v0.b;
			return A2($author$project$View$Dialog$Users$viewConfirmDeleteUser, userId, nickname);
		case 2:
			var nickname = _v0.b;
			return $author$project$View$Dialog$Users$viewDeletingUser(nickname);
		case 3:
			var nickname = _v0.a;
			var err = _v0.b;
			return A2($author$project$View$Dialog$Users$viewDeleteUserError, nickname, err);
		default:
			var _v1 = state.cv;
			switch (_v1.$) {
				case 1:
					var userId = _v1.a;
					var nickname = _v1.b;
					return A2($author$project$View$Dialog$Users$viewConfirmResetApikey, userId, nickname);
				case 2:
					var nickname = _v1.b;
					return $author$project$View$Dialog$Users$viewResettingApikey(nickname);
				case 3:
					var nickname = _v1.a;
					var newApikey = _v1.b;
					return A2($author$project$View$Dialog$Users$viewResetApikeyComplete, nickname, newApikey);
				default:
					var filteredUsers = $elm$core$String$isEmpty(state.bt) ? state.c8 : A2(
						$elm$core$List$filter,
						$author$project$View$Dialog$Users$userMatchesFilter(state.bt),
						state.c8);
					return $elm$core$List$isEmpty(state.c8) ? A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__loading')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Loading users...')
							])) : ($elm$core$List$isEmpty(filteredUsers) ? A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__empty')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('No users match your filter.')
							])) : A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__list')
							]),
						A2(
							$elm$core$List$map,
							$author$project$View$Dialog$Users$viewUserListItem(state.be),
							filteredUsers)));
			}
	}
};
var $author$project$View$Dialog$Users$viewUsersListDialog = function (state) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('users-list-dialog')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('User Management')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('dialog__close'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('\u00D7')
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__tabs')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__tab'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('is-active', !state.aY)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$SwitchUsersListPane))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'Users (' + ($elm$core$String$fromInt(
									$elm$core$List$length(state.c8)) + ')'))
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__tab'),
								$elm$html$Html$Attributes$classList(
								_List_fromArray(
									[
										_Utils_Tuple2('is-active', state.aY === 1)
									])),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$SwitchUsersListPane))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(
								'Pending (' + ($elm$core$String$fromInt(
									$elm$core$List$length(state.ce)) + ')'))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('users-list-dialog__filter')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('users-list-dialog__filter-wrapper')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$input,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('users-list-dialog__filter-input'),
										$elm$html$Html$Attributes$type_('text'),
										$elm$html$Html$Attributes$placeholder('Filter by nickname or email...'),
										$elm$html$Html$Attributes$value(state.bt),
										$elm$html$Html$Events$onInput(
										A2($elm$core$Basics$composeL, $author$project$Msg$AdminMsg, $author$project$Update$Admin$UpdateUsersListFilter)),
										$author$project$View$Dialog$Users$onEscapeClear(state.bt)
									]),
								_List_Nil),
								$elm$core$String$isEmpty(state.bt) ? $elm$html$Html$text('') : A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('users-list-dialog__filter-clear'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg(
											$author$project$Update$Admin$UpdateUsersListFilter(''))),
										$elm$html$Html$Attributes$title('Clear filter (Esc)')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('\u232B')
									]))
							]))
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__body')
					]),
				_List_fromArray(
					[
						function () {
						var _v0 = state.aY;
						if (!_v0) {
							return $author$project$View$Dialog$Users$viewUsersPane(state);
						} else {
							return $author$project$View$Dialog$Users$viewPendingPane(state);
						}
					}()
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('dialog__footer')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn--secondary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Close')
							])),
						function () {
						var _v1 = state.aY;
						if (!_v1) {
							return A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn--primary'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg($author$project$Update$Admin$OpenCreateUserDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Create User')
									]));
						} else {
							return $elm$html$Html$text('');
						}
					}()
					]))
			]));
};
var $author$project$View$Dialog$viewDialog = function (model) {
	var serverData = $author$project$Model$getCurrentServerData(model);
	var _v0 = model.bk;
	if (_v0.$ === 1) {
		return $elm$html$Html$text('');
	} else {
		var dialog = _v0.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('dialog-overlay'),
					A2(
					$author$project$View$Helpers$onMouseDownTarget,
					'dialog-overlay',
					$author$project$Msg$ServerMsg($author$project$Update$Server$CloseDialog))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('dialog')
						]),
					_List_fromArray(
						[
							function () {
							switch (dialog.$) {
								case 0:
									var form = dialog.a;
									return A2($author$project$View$Dialog$Server$viewAddServerDialog, model.bG, form);
								case 1:
									var serverUrl = dialog.a;
									var form = dialog.b;
									return A2($author$project$View$Dialog$Server$viewEditServerDialog, serverUrl, form);
								case 2:
									var serverUrl = dialog.a;
									return $author$project$View$Dialog$Server$viewRemoveServerDialog(serverUrl);
								case 3:
									var serverUrl = dialog.a;
									var form = dialog.b;
									return A2($author$project$View$Dialog$Auth$viewConnectDialog, serverUrl, form);
								case 4:
									var serverUrl = dialog.a;
									var form = dialog.b;
									return A2($author$project$View$Dialog$Auth$viewRegisterDialog, serverUrl, form);
								case 5:
									var form = dialog.a;
									return $author$project$View$Dialog$Session$viewCreateSessionDialog(form);
								case 6:
									var form = dialog.a;
									return A2($author$project$View$Dialog$Users$viewInviteUserDialog, form, serverData.c7);
								case 7:
									return A2($author$project$View$Dialog$Users$viewInvitationsDialog, serverData.bL, serverData.cH);
								case 8:
									var errorMsg = dialog.a;
									return A2($author$project$View$Dialog$Races$viewRacesDialog, errorMsg, serverData.cp);
								case 9:
									var form = dialog.a;
									return A2($author$project$View$Dialog$Races$viewSetupRaceDialog, form, serverData.cp);
								case 11:
									var form = dialog.a;
									return $author$project$View$Dialog$Rules$viewRulesDialog(form);
								case 12:
									var form = dialog.a;
									var hasConflict = A2(
										$elm$core$Maybe$withDefault,
										false,
										A2(
											$elm$core$Maybe$map,
											$elm$core$Set$member(form.df),
											A2($elm$core$Dict$get, form.fk, serverData.b5)));
									return A2($author$project$View$Dialog$TurnFiles$viewTurnFilesDialog, form, hasConflict);
								case 13:
									return A6($author$project$View$Dialog$Settings$viewSettingsDialog, model.a1, model.dd, model.de, model.b1, model.b2, model.ba);
								case 14:
									var state = dialog.a;
									return $author$project$View$Dialog$Users$viewUsersListDialog(state);
								case 15:
									var form = dialog.a;
									return $author$project$View$Dialog$Users$viewCreateUserDialog(form);
								case 16:
									var state = dialog.a;
									return $author$project$View$Dialog$ApiKey$viewChangeApikeyDialog(state);
								case 10:
									var form = dialog.a;
									return $author$project$View$Dialog$RaceBuilder$viewRaceBuilderDialog(form);
								case 17:
									var form = dialog.a;
									return $author$project$View$Dialog$MapViewer$viewMapViewerDialog(form);
								case 18:
									var form = dialog.a;
									return $author$project$View$Dialog$Bots$viewAddBotDialog(form);
								case 19:
									var form = dialog.a;
									return $author$project$View$Dialog$SwitchToAI$viewSwitchToAIDialog(form);
								case 20:
									var sessionId = dialog.a;
									return $author$project$View$Dialog$SessionBackup$viewSessionBackupDialog(sessionId);
								default:
									var form = dialog.a;
									return $author$project$View$Dialog$UnblockTurn$viewUnblockTurnDialog(form);
							}
						}()
						]))
				]));
	}
};
var $author$project$Update$Sessions$ArchiveSession = function (a) {
	return {$: 21, a: a};
};
var $author$project$Update$SessionDetail$CloseSessionDetail = {$: 1};
var $author$project$Update$Sessions$DeleteSession = function (a) {
	return {$: 15, a: a};
};
var $author$project$Update$Sessions$DownloadHistoricBackup = function (a) {
	return {$: 32, a: a};
};
var $author$project$Update$Sessions$JoinSession = function (a) {
	return {$: 13, a: a};
};
var $author$project$Update$TurnFiles$LaunchStars = function (a) {
	return {$: 4, a: a};
};
var $author$project$Update$Admin$OpenAddBotDialog = function (a) {
	return {$: 0, a: a};
};
var $author$project$Update$SessionDetail$OpenInviteDialog = {$: 4};
var $author$project$Update$Rules$OpenRulesDialog = F2(
	function (a, b) {
		return {$: 0, a: a, b: b};
	});
var $author$project$Update$Sessions$OpenSessionBackupDialog = function (a) {
	return {$: 28, a: a};
};
var $author$project$Update$Races$OpenSetupRaceDialog = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$Admin$OpenStarsBrowser = F2(
	function (a, b) {
		return {$: 44, a: a, b: b};
	});
var $author$project$Update$Sessions$QuitSession = function (a) {
	return {$: 17, a: a};
};
var $author$project$Update$Sessions$StartGame = function (a) {
	return {$: 25, a: a};
};
var $author$project$Update$SessionDetail$TogglePlayersExpanded = {$: 2};
var $elm$core$List$all = F2(
	function (isOkay, list) {
		return !A2(
			$elm$core$List$any,
			A2($elm$core$Basics$composeL, $elm$core$Basics$not, isOkay),
			list);
	});
var $author$project$View$Icons$archive = '📦';
var $author$project$View$Icons$collapse = '▶';
var $author$project$View$Icons$download = '\u2B07';
var $author$project$View$Icons$expand = '▼';
var $elm$core$List$maximum = function (list) {
	if (list.b) {
		var x = list.a;
		var xs = list.b;
		return $elm$core$Maybe$Just(
			A3($elm$core$List$foldl, $elm$core$Basics$max, x, xs));
	} else {
		return $elm$core$Maybe$Nothing;
	}
};
var $elm$core$Dict$sizeHelp = F2(
	function (n, dict) {
		sizeHelp:
		while (true) {
			if (dict.$ === -2) {
				return n;
			} else {
				var left = dict.d;
				var right = dict.e;
				var $temp$n = A2($elm$core$Dict$sizeHelp, n + 1, right),
					$temp$dict = left;
				n = $temp$n;
				dict = $temp$dict;
				continue sizeHelp;
			}
		}
	});
var $elm$core$Dict$size = function (dict) {
	return A2($elm$core$Dict$sizeHelp, 0, dict);
};
var $elm$core$List$sortBy = _List_sortBy;
var $elm$core$List$sort = function (xs) {
	return A2($elm$core$List$sortBy, $elm$core$Basics$identity, xs);
};
var $author$project$Api$FileAccess$describe = function (access) {
	return access.b$ + (' downloaded the files of all players' + ((access.a0 ? ', up to year ' : ' for year ') + ($elm$core$String$fromInt(access.df) + (' (' + (access.bf + ')')))));
};
var $author$project$View$SessionDetail$viewFileAccesses = function (accesses) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('session-detail__section session-detail__file-accesses')
			]),
		A2(
			$elm$core$List$map,
			function (access) {
				return A2(
					$elm$html$Html$div,
					_List_Nil,
					_List_fromArray(
						[
							$elm$html$Html$text(
							$author$project$Api$FileAccess$describe(access))
						]));
			},
			accesses));
};
var $author$project$View$SessionDetail$viewInvitee = function (invitation) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('session-detail__member session-detail__invitee')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$span,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('session-detail__invitee-name')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(invitation.ec)
					])),
				A2(
				$elm$html$Html$button,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('btn btn--danger btn--xs'),
						$elm$html$Html$Events$onClick(
						$author$project$Msg$SessionDetailMsg(
							$author$project$Update$SessionDetail$CancelSentInvitation(invitation.d9))),
						$elm$html$Html$Attributes$title('Cancel invitation')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('×')
					]))
			]));
};
var $author$project$View$Helpers$getNickname = F2(
	function (userProfiles, userId) {
		return A2(
			$elm$core$Maybe$withDefault,
			userId,
			A2(
				$elm$core$Maybe$map,
				function ($) {
					return $.b$;
				},
				$elm$core$List$head(
					A2(
						$elm$core$List$filter,
						function (u) {
							return _Utils_eq(u.d9, userId);
						},
						userProfiles))));
	});
var $author$project$View$SessionDetail$viewMemberId = F2(
	function (userProfiles, memberId) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('session-detail__member')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					A2($author$project$View$Helpers$getNickname, userProfiles, memberId))
				]));
	});
var $author$project$Update$Sessions$PromoteMember = F2(
	function (a, b) {
		return {$: 19, a: a, b: b};
	});
var $author$project$View$SessionDetail$viewMemberWithPromote = F4(
	function (userProfiles, isManager, sessionId, memberId) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('session-detail__member-wrapper')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-detail__member')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(
							A2($author$project$View$Helpers$getNickname, userProfiles, memberId))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-detail__member-actions')
						]),
					_List_fromArray(
						[
							isManager ? A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn--primary btn--xs'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$SessionsMsg(
										A2($author$project$Update$Sessions$PromoteMember, sessionId, memberId))),
									$elm$html$Html$Attributes$title('Promote to manager')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Promote')
								])) : $elm$html$Html$text('')
						]))
				]));
	});
var $author$project$Update$DragDrop$MouseDownOnPlayer = F4(
	function (a, b, c, d) {
		return {$: 0, a: a, b: b, c: c, d: d};
	});
var $author$project$Update$DragDrop$MouseEnterPlayer = function (a) {
	return {$: 2, a: a};
};
var $author$project$Update$DragDrop$MouseLeavePlayer = {$: 3};
var $author$project$Update$Admin$OpenSwitchToAIDialog = F3(
	function (a, b, c) {
		return {$: 45, a: a, b: b, c: c};
	});
var $author$project$Update$Admin$RemoveBotPlayer = F2(
	function (a, b) {
		return {$: 5, a: a, b: b};
	});
var $author$project$Update$Sessions$SetPlayerReady = F2(
	function (a, b) {
		return {$: 23, a: a, b: b};
	});
var $author$project$Update$Admin$SwitchToHuman = F2(
	function (a, b) {
		return {$: 49, a: a, b: b};
	});
var $author$project$Api$AIType$fromString = function (str) {
	switch (str) {
		case 'HE':
			return $elm$core$Maybe$Just(0);
		case 'SS':
			return $elm$core$Maybe$Just(1);
		case 'IS':
			return $elm$core$Maybe$Just(2);
		case 'CA':
			return $elm$core$Maybe$Just(3);
		case 'PP':
			return $elm$core$Maybe$Just(4);
		case 'AR':
			return $elm$core$Maybe$Just(5);
		default:
			return $elm$core$Maybe$Nothing;
	}
};
var $elm$virtual_dom$VirtualDom$MayPreventDefault = function (a) {
	return {$: 2, a: a};
};
var $elm$html$Html$Events$preventDefaultOn = F2(
	function (event, decoder) {
		return A2(
			$elm$virtual_dom$VirtualDom$on,
			event,
			$elm$virtual_dom$VirtualDom$MayPreventDefault(decoder));
	});
var $author$project$View$SessionDetail$viewPlayerRow = function (userProfiles) {
	return function (myRace) {
		return function (sessionId) {
			return function (currentUserId) {
				return function (isManager) {
					return function (isGlobalManager) {
						return function (sessionStarted) {
							return function (dragState) {
								return function (playerControlList) {
									return function (index) {
										return function (player) {
											var playerOrder = index;
											var playerNumber = index + 1;
											var playerControl = $elm$core$List$head(
												A2(
													$elm$core$List$filter,
													function (pc) {
														return _Utils_eq(pc.eS, playerOrder);
													},
													playerControlList));
											var nickname = A2($author$project$View$Helpers$getNickname, userProfiles, player.fP);
											var isDragging = function () {
												if (!dragState.$) {
													var ds = dragState.a;
													return _Utils_eq(ds.dF, player.fP);
												} else {
													return false;
												}
											}();
											var isDragOver = function () {
												if (!dragState.$) {
													var ds = dragState.a;
													return _Utils_eq(
														ds.dC,
														$elm$core$Maybe$Just(player.fP));
												} else {
													return false;
												}
											}();
											var isCurrentUser = _Utils_eq(
												currentUserId,
												$elm$core$Maybe$Just(player.fP));
											var isAIControlled = function () {
												if (!playerControl.$) {
													var pc = playerControl.a;
													return pc.dw === 1;
												} else {
													return false;
												}
											}();
											var displayName = function () {
												if (player.eg) {
													var _v3 = player.dp;
													if (!_v3.$) {
														var raceName = _v3.a;
														return raceName;
													} else {
														return 'Bot #' + $elm$core$String$fromInt(playerNumber);
													}
												} else {
													if (isCurrentUser) {
														if (!myRace.$) {
															var race = myRace.a;
															return nickname + (' (' + (race.ez + ')'));
														} else {
															return nickname;
														}
													} else {
														return nickname;
													}
												}
											}();
											var canManagePlayerControl = (isManager || isGlobalManager) && sessionStarted;
											var canDrag = isManager && (!sessionStarted);
											var mouseAttrs = canDrag ? _List_fromArray(
												[
													A2(
													$elm$html$Html$Events$preventDefaultOn,
													'mousedown',
													A3(
														$elm$json$Json$Decode$map2,
														F2(
															function (x, y) {
																return _Utils_Tuple2(
																	$author$project$Msg$DragDropMsg(
																		A4($author$project$Update$DragDrop$MouseDownOnPlayer, player.fP, player.fP, x, y)),
																	true);
															}),
														A2($elm$json$Json$Decode$field, 'clientX', $elm$json$Json$Decode$float),
														A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float))),
													A2(
													$elm$html$Html$Events$on,
													'mouseenter',
													$elm$json$Json$Decode$succeed(
														$author$project$Msg$DragDropMsg(
															$author$project$Update$DragDrop$MouseEnterPlayer(player.fP)))),
													A2(
													$elm$html$Html$Events$on,
													'mouseleave',
													$elm$json$Json$Decode$succeed(
														$author$project$Msg$DragDropMsg($author$project$Update$DragDrop$MouseLeavePlayer)))
												]) : _List_Nil;
											var aiTypeName = function () {
												if (!playerControl.$) {
													var pc = playerControl.a;
													var _v2 = pc.di;
													if (!_v2.$) {
														var aiCode = _v2.a;
														return A2(
															$elm$core$Maybe$map,
															$author$project$Api$AIType$toRaceName,
															$author$project$Api$AIType$fromString(aiCode));
													} else {
														return $elm$core$Maybe$Nothing;
													}
												} else {
													return $elm$core$Maybe$Nothing;
												}
											}();
											return A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__player-wrapper'),
														$elm$html$Html$Attributes$classList(
														_List_fromArray(
															[
																_Utils_Tuple2('session-detail__player-wrapper--dragging', isDragging),
																_Utils_Tuple2('session-detail__player-wrapper--drag-over', isDragOver)
															]))
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_Utils_ap(
															_List_fromArray(
																[
																	$elm$html$Html$Attributes$class('session-detail__player'),
																	$elm$html$Html$Attributes$classList(
																	_List_fromArray(
																		[
																			_Utils_Tuple2('session-detail__player--draggable', canDrag)
																		]))
																]),
															mouseAttrs),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__player-number')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text(
																		$elm$core$String$fromInt(playerNumber))
																	])),
																A2(
																$elm$html$Html$div,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__player-info')
																	]),
																_List_fromArray(
																	[
																		A2(
																		$elm$html$Html$span,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$class('session-detail__player-id')
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(displayName)
																			])),
																		A2(
																		$elm$html$Html$span,
																		_List_fromArray(
																			[
																				$elm$html$Html$Attributes$class('session-detail__player-status'),
																				$elm$html$Html$Attributes$classList(
																				_List_fromArray(
																					[
																						_Utils_Tuple2('session-detail__player-status--ready', player.e1),
																						_Utils_Tuple2('session-detail__player-status--not-ready', (!player.e1) && (!player.eg)),
																						_Utils_Tuple2('session-detail__player-status--bot', player.eg),
																						_Utils_Tuple2('session-detail__player-status--ai-controlled', isAIControlled && canManagePlayerControl)
																					]))
																			]),
																		_List_fromArray(
																			[
																				$elm$html$Html$text(
																				player.eg ? 'AI Player' : (player.e1 ? 'Ready' : 'Not Ready'))
																			])),
																		function () {
																		if (canManagePlayerControl && (!player.eg)) {
																			if (!aiTypeName.$) {
																				var typeName = aiTypeName.a;
																				return A2(
																					$elm$html$Html$span,
																					_List_fromArray(
																						[
																							$elm$html$Html$Attributes$class('session-detail__ai-indicator session-detail__ai-indicator--ai')
																						]),
																					_List_fromArray(
																						[
																							$elm$html$Html$text('AI: ' + typeName)
																						]));
																			} else {
																				return (!$elm$core$List$isEmpty(playerControlList)) ? A2(
																					$elm$html$Html$span,
																					_List_fromArray(
																						[
																							$elm$html$Html$Attributes$class('session-detail__ai-indicator session-detail__ai-indicator--human')
																						]),
																					_List_fromArray(
																						[
																							$elm$html$Html$text('Human')
																						])) : $elm$html$Html$text('');
																			}
																		} else {
																			return $elm$html$Html$text('');
																		}
																	}()
																	]))
															])),
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__player-actions')
															]),
														_List_fromArray(
															[
																(isCurrentUser && (!sessionStarted)) ? A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class(
																		player.e1 ? 'btn btn-secondary btn-sm' : 'btn btn-success btn-sm'),
																		$elm$html$Html$Events$onClick(
																		$author$project$Msg$SessionsMsg(
																			A2($author$project$Update$Sessions$SetPlayerReady, sessionId, !player.e1)))
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text(
																		player.e1 ? 'Unready' : 'Ready')
																	])) : ((player.eg && (isManager && (!sessionStarted))) ? A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('btn btn-danger btn-sm session-detail__remove-bot'),
																		$elm$html$Html$Events$onClick(
																		$author$project$Msg$AdminMsg(
																			A2($author$project$Update$Admin$RemoveBotPlayer, sessionId, player.d9))),
																		$elm$html$Html$Attributes$title('Remove bot player')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('×')
																	])) : ((canManagePlayerControl && (!player.eg)) ? (isAIControlled ? A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('btn btn-secondary btn-sm'),
																		$elm$html$Html$Events$onClick(
																		$author$project$Msg$AdminMsg(
																			A2($author$project$Update$Admin$SwitchToHuman, sessionId, playerOrder))),
																		$elm$html$Html$Attributes$title('Switch back to human control')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Switch to Human')
																	])) : ((!$elm$core$List$isEmpty(playerControlList)) ? A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('btn btn-warning btn-sm'),
																		$elm$html$Html$Events$onClick(
																		$author$project$Msg$AdminMsg(
																			A3($author$project$Update$Admin$OpenSwitchToAIDialog, sessionId, playerOrder, nickname))),
																		$elm$html$Html$Attributes$title('Switch player to AI control')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Switch to AI')
																	])) : $elm$html$Html$text(''))) : $elm$html$Html$text('')))
															]))
													]));
										};
									};
								};
							};
						};
					};
				};
			};
		};
	};
};
var $author$project$Update$Admin$OpenUnblockTurnDialog = F2(
	function (a, b) {
		return {$: 53, a: a, b: b};
	});
var $author$project$View$SessionDetail$viewTurnFailure = F2(
	function (sessionId, failure) {
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('session-detail__section session-detail__turn-failure')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-detail__turn-failure-summary')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(failure.fz)
						])),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('btn btn-primary btn-sm'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$AdminMsg(
								A2($author$project$Update$Admin$OpenUnblockTurnDialog, sessionId, failure))),
							$elm$html$Html$Attributes$title('See what happened, then discard the blocking orders or try again')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('Unblock...')
						]))
				]));
	});
var $author$project$Update$TurnFiles$OpenTurnFilesDialog = F3(
	function (a, b, c) {
		return {$: 0, a: a, b: b, c: c};
	});
var $author$project$View$SessionList$viewOrdersSummary = function (players) {
	var total = $elm$core$List$length(players);
	var submitted = $elm$core$List$length(
		A2(
			$elm$core$List$filter,
			function ($) {
				return $.fx;
			},
			players));
	var allSubmitted = _Utils_eq(submitted, total);
	return A2(
		$elm$html$Html$span,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('session-detail__orders-summary'),
				$elm$html$Html$Attributes$classList(
				_List_fromArray(
					[
						_Utils_Tuple2('session-detail__orders-summary--complete', allSubmitted)
					]))
			]),
		_List_fromArray(
			[
				$elm$html$Html$text(
				$elm$core$String$fromInt(submitted) + ('/' + $elm$core$String$fromInt(total)))
			]));
};
var $author$project$View$SessionDetail$viewTurnItem = F4(
	function (sessionId, year, isLatest, maybeOrdersStatus) {
		var ordersBadge = function () {
			if (!maybeOrdersStatus.$) {
				var ordersStatus = maybeOrdersStatus.a;
				return $author$project$View$SessionList$viewOrdersSummary(ordersStatus.eT);
			} else {
				return isLatest ? A2(
					$elm$html$Html$span,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-detail__orders-loading')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text('...')
						])) : $elm$html$Html$text('');
			}
		}();
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('session-detail__turn-link'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2('session-detail__turn-link--latest', isLatest)
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$TurnFilesMsg(
						A3($author$project$Update$TurnFiles$OpenTurnFilesDialog, sessionId, year, isLatest)))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(
					'Year ' + $elm$core$String$fromInt(year)),
					ordersBadge
				]));
	});
var $author$project$View$SessionDetail$viewSessionDetail = F5(
	function (session, detail, availableTurns, ordersStatusByYear, model) {
		var serverData = $author$project$Model$getCurrentServerData(model);
		var isGlobalManager = function () {
			var _v13 = serverData.an;
			if (_v13.$ === 2) {
				var info = _v13.a;
				return info.ei;
			} else {
				return false;
			}
		}();
		var hasStarsExe = A2(
			$elm$core$Maybe$withDefault,
			false,
			A2($elm$core$Dict$get, session.d9, serverData.cN));
		var hasInvitation = A2(
			$elm$core$List$any,
			function (inv) {
				return _Utils_eq(inv.fk, session.d9);
			},
			serverData.bL);
		var currentUserId = $author$project$Model$getCurrentUserId(model);
		var isManager = function () {
			if (!currentUserId.$) {
				var uid = currentUserId.a;
				return A2($elm$core$List$member, uid, session.ep);
			} else {
				return false;
			}
		}();
		var isMemberOrManager = function () {
			if (!currentUserId.$) {
				var uid = currentUserId.a;
				return A2($elm$core$List$member, uid, session.er) || A2($elm$core$List$member, uid, session.ep);
			} else {
				return false;
			}
		}();
		var isPlayer = function () {
			if (!currentUserId.$) {
				var uid = currentUserId.a;
				return A2(
					$elm$core$List$any,
					function (p) {
						return _Utils_eq(p.fP, uid);
					},
					session.eT);
			} else {
				return false;
			}
		}();
		var currentPlayerReady = function () {
			if (!currentUserId.$) {
				var uid = currentUserId.a;
				return A2(
					$elm$core$Maybe$withDefault,
					false,
					A2(
						$elm$core$Maybe$map,
						function ($) {
							return $.e1;
						},
						$elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (p) {
									return _Utils_eq(p.fP, uid);
								},
								session.eT))));
			} else {
				return false;
			}
		}();
		var showSetupRaceButton = isMemberOrManager && ((!currentPlayerReady) && (!$author$project$Api$Session$isStarted(session)));
		var currentPlayerNumber = function () {
			if (!currentUserId.$) {
				var uid = currentUserId.a;
				return A2(
					$elm$core$Maybe$withDefault,
					1,
					A2(
						$elm$core$Maybe$map,
						function (_v8) {
							var idx = _v8.a;
							return idx + 1;
						},
						$elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (_v7) {
									var p = _v7.b;
									return _Utils_eq(p.fP, uid);
								},
								A2($elm$core$List$indexedMap, $elm$core$Tuple$pair, session.eT)))));
			} else {
				return 1;
			}
		}();
		var canQuit = isMemberOrManager && ((!$author$project$Api$Session$isStarted(session)) && ((!currentPlayerReady) && ((!isManager) || ($elm$core$List$length(session.ep) > 1))));
		var canJoin = (!isMemberOrManager) && ((!$author$project$Api$Session$isStarted(session)) && (session.ej || hasInvitation));
		var canAddBot = (isManager || isGlobalManager) && ((!$author$project$Api$Session$isStarted(session)) && ($elm$core$List$length(session.eT) < 16));
		var allPlayersReady = (!$elm$core$List$isEmpty(session.eT)) && A2(
			$elm$core$List$all,
			function ($) {
				return $.e1;
			},
			session.eT);
		var startGameBlockedReason = $author$project$Api$Session$isStarted(session) ? $elm$core$Maybe$Just('Game has already started') : ((!session.fe) ? $elm$core$Maybe$Just('Rules must be configured first') : ($elm$core$List$isEmpty(session.eT) ? $elm$core$Maybe$Just('No players have joined yet') : ((!allPlayersReady) ? $elm$core$Maybe$Just('All players must be ready') : $elm$core$Maybe$Nothing)));
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('session-detail')
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-detail__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-detail__back'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$SessionDetailMsg($author$project$Update$SessionDetail$CloseSessionDetail))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('< Back')
								])),
							A2(
							$elm$html$Html$h2,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-detail__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(session.ey)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-detail__header-actions')
								]),
							_List_fromArray(
								[
									canJoin ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--primary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$JoinSession(session.d9)))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Join')
										])) : $elm$html$Html$text(''),
									function () {
									if (isManager && (!$author$project$Api$Session$isStarted(session))) {
										var isStarting = _Utils_eq(
											model.cX,
											$elm$core$Maybe$Just(session.d9));
										if (isStarting) {
											return A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('btn btn--success btn--loading'),
														$elm$html$Html$Attributes$disabled(true)
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Starting...')
													]));
										} else {
											if (!startGameBlockedReason.$) {
												var reason = startGameBlockedReason.a;
												return A2(
													$elm$html$Html$span,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('tooltip-wrapper'),
															A2($elm$html$Html$Attributes$attribute, 'title', reason)
														]),
													_List_fromArray(
														[
															A2(
															$elm$html$Html$button,
															_List_fromArray(
																[
																	$elm$html$Html$Attributes$class('btn btn--success btn--disabled'),
																	$elm$html$Html$Attributes$disabled(true)
																]),
															_List_fromArray(
																[
																	$elm$html$Html$text('Start Game')
																]))
														]));
											} else {
												return A2(
													$elm$html$Html$button,
													_List_fromArray(
														[
															$elm$html$Html$Attributes$class('btn btn--success'),
															$elm$html$Html$Events$onClick(
															$author$project$Msg$SessionsMsg(
																$author$project$Update$Sessions$StartGame(session.d9)))
														]),
													_List_fromArray(
														[
															$elm$html$Html$text('Start Game')
														]));
											}
										}
									} else {
										return $elm$html$Html$text('');
									}
								}(),
									(isManager && (!$author$project$Api$Session$isStarted(session))) ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--primary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionDetailMsg($author$project$Update$SessionDetail$OpenInviteDialog))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Invite User')
										])) : $elm$html$Html$text(''),
									(isManager && $author$project$Api$Session$isStarted(session)) ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$OpenSessionBackupDialog(session.d9))),
											A2($elm$html$Html$Attributes$attribute, 'title', 'Download the files of all players, they will be informed')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text($author$project$View$Icons$download + ' Backup')
										])) : $elm$html$Html$text(''),
									(isPlayer && ($author$project$Api$Session$isStarted(session) || $author$project$Api$Session$isArchived(session))) ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$DownloadHistoricBackup(session.d9))),
											A2(
											$elm$html$Html$Attributes$attribute,
											'title',
											$author$project$Api$Session$isArchived(session) ? 'Download the historic game files of all players' : 'Download your own historic game files')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text($author$project$View$Icons$download + ' Historic')
										])) : $elm$html$Html$text(''),
									(isManager && $author$project$Api$Session$isStarted(session)) ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$ArchiveSession(session.d9))),
											A2($elm$html$Html$Attributes$attribute, 'title', 'Mark session as archived (finished)')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text($author$project$View$Icons$archive + ' Archive')
										])) : $elm$html$Html$text(''),
									isManager ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--danger'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$DeleteSession(session.d9)))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Delete')
										])) : $elm$html$Html$text(''),
									canQuit ? A2(
									$elm$html$Html$button,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('btn btn--secondary'),
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$QuitSession(session.d9)))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Quit')
										])) : $elm$html$Html$text('')
								]))
						])),
					function () {
					var sessionInvitees = A2(
						$elm$core$List$filter,
						function (inv) {
							return _Utils_eq(inv.fk, session.d9);
						},
						serverData.cH);
					return A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('session-detail__content')
							]),
						_List_fromArray(
							[
								function () {
								var _v1 = A2($elm$core$Dict$get, session.d9, serverData.cS);
								if (!_v1.$) {
									var failure = _v1.a;
									return ((isManager || isGlobalManager) && $author$project$Api$Session$isStarted(session)) ? A2($author$project$View$SessionDetail$viewTurnFailure, session.d9, failure) : $elm$html$Html$text('');
								} else {
									return $elm$html$Html$text('');
								}
							}(),
								function () {
								var _v2 = A2(
									$elm$core$Maybe$withDefault,
									_List_Nil,
									A2($elm$core$Dict$get, session.d9, serverData.cL));
								if (!_v2.b) {
									return $elm$html$Html$text('');
								} else {
									var accesses = _v2;
									return $author$project$View$SessionDetail$viewFileAccesses(accesses);
								}
							}(),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('session-detail__section-row')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__section session-detail__section--two-thirds')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$h3,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__section-title')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Info')
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__info')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__row')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__label')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Status')
																	])),
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__value'),
																		$elm$html$Html$Attributes$classList(
																		_List_fromArray(
																			[
																				_Utils_Tuple2(
																				'session-detail__value--started',
																				$author$project$Api$Session$isStarted(session)),
																				_Utils_Tuple2(
																				'session-detail__value--archived',
																				$author$project$Api$Session$isArchived(session)),
																				_Utils_Tuple2(
																				'session-detail__value--not-started',
																				(!$author$project$Api$Session$isStarted(session)) && (!$author$project$Api$Session$isArchived(session)))
																			]))
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text(
																		$author$project$Api$Session$isArchived(session) ? 'Archived' : ($author$project$Api$Session$isStarted(session) ? 'Started' : 'Not Started'))
																	]))
															])),
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__row')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__label')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Visibility')
																	])),
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__value')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text(
																		session.ej ? 'Public' : 'Private')
																	]))
															])),
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__row')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__label')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Session ID')
																	])),
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__value session-detail__value--mono')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text(session.d9)
																	]))
															])),
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__row')
															]),
														_List_fromArray(
															[
																A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__label')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Rules')
																	])),
																session.fe ? A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('btn btn-sm btn-secondary'),
																		$elm$html$Html$Events$onClick(
																		$author$project$Msg$RulesMsg(
																			A2($author$project$Update$Rules$OpenRulesDialog, session.d9, session.fe)))
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('View Rules')
																	])) : (isManager ? A2(
																$elm$html$Html$button,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('btn btn-sm btn-primary'),
																		$elm$html$Html$Events$onClick(
																		$author$project$Msg$RulesMsg(
																			A2($author$project$Update$Rules$OpenRulesDialog, session.d9, session.fe)))
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Configure Rules')
																	])) : A2(
																$elm$html$Html$span,
																_List_fromArray(
																	[
																		$elm$html$Html$Attributes$class('session-detail__value session-detail__value--muted')
																	]),
																_List_fromArray(
																	[
																		$elm$html$Html$text('Not configured')
																	])))
															]))
													]))
											])),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__section session-detail__section--one-third')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$h3,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__section-title')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														'Managers (' + ($elm$core$String$fromInt(
															$elm$core$List$length(session.ep)) + ')'))
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__members')
													]),
												$elm$core$List$isEmpty(session.ep) ? _List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__empty')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('No managers')
															]))
													]) : A2(
													$elm$core$List$map,
													$author$project$View$SessionDetail$viewMemberId(serverData.c7),
													session.ep))
											]))
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('session-detail__section-row')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__section session-detail__section--half')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$h3,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__section-title')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														'Members (' + ($elm$core$String$fromInt(
															$elm$core$List$length(session.er)) + ')'))
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__members')
													]),
												$elm$core$List$isEmpty(session.er) ? _List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__empty')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('No members')
															]))
													]) : A2(
													$elm$core$List$map,
													A3($author$project$View$SessionDetail$viewMemberWithPromote, serverData.c7, isManager, session.d9),
													session.er))
											])),
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__section session-detail__section--half')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$h3,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__section-title')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														'Invitees (' + ($elm$core$String$fromInt(
															$elm$core$List$length(sessionInvitees)) + ')'))
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__members')
													]),
												$elm$core$List$isEmpty(sessionInvitees) ? _List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__empty')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('No pending invitations')
															]))
													]) : A2($elm$core$List$map, $author$project$View$SessionDetail$viewInvitee, sessionInvitees))
											]))
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('session-detail__section')
									]),
								_List_fromArray(
									[
										A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__section-header')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$h3,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__section-title session-detail__section-title--clickable'),
														$elm$html$Html$Attributes$title('Players are members who have already set the race with which they want to play. Click to expand/collapse.'),
														$elm$html$Html$Events$onClick(
														$author$project$Msg$SessionDetailMsg($author$project$Update$SessionDetail$TogglePlayersExpanded))
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__expand-icon')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text(
																detail.eU ? $author$project$View$Icons$expand : $author$project$View$Icons$collapse)
															])),
														$elm$html$Html$text(
														'Players (' + ($elm$core$String$fromInt(
															$elm$core$List$length(session.eT)) + ')')),
														A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__help-icon')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('?')
															]))
													])),
												showSetupRaceButton ? A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('btn btn-success btn-sm'),
														$elm$html$Html$Events$onClick(
														$author$project$Msg$RacesMsg(
															$author$project$Update$Races$OpenSetupRaceDialog(session.d9)))
													]),
												_List_fromArray(
													[
														$elm$html$Html$text(
														isPlayer ? 'Change Race' : 'Setup My Race')
													])) : $elm$html$Html$text(''),
												canAddBot ? A2(
												$elm$html$Html$button,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('btn btn-secondary btn-sm'),
														$elm$html$Html$Events$onClick(
														$author$project$Msg$AdminMsg(
															$author$project$Update$Admin$OpenAddBotDialog(session.d9))),
														$elm$html$Html$Attributes$title('Add a bot player to this session')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('+ Add Bot')
													])) : $elm$html$Html$text('')
											])),
										detail.eU ? A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__players')
											]),
										function () {
											if ($elm$core$List$isEmpty(session.eT)) {
												return _List_fromArray(
													[
														A2(
														$elm$html$Html$div,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__empty')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('No players yet')
															]))
													]);
											} else {
												var playerControlList = A2(
													$elm$core$Maybe$withDefault,
													_List_Nil,
													A2($elm$core$Dict$get, session.d9, serverData.cP));
												var myRace = A2($elm$core$Dict$get, session.d9, serverData.cQ);
												return A2(
													$elm$core$List$indexedMap,
													F2(
														function (idx, player) {
															return $author$project$View$SessionDetail$viewPlayerRow(serverData.c7)(myRace)(session.d9)(currentUserId)(isManager)(isGlobalManager)(
																$author$project$Api$Session$isStarted(session))(detail.dE)(playerControlList)(idx)(player);
														}),
													session.eT);
											}
										}()) : $elm$html$Html$text('')
									])),
								function () {
								if ($author$project$Api$Session$isStarted(session) && (!$elm$core$Dict$isEmpty(availableTurns))) {
									var sortedYears = $elm$core$List$sort(
										$elm$core$Dict$keys(availableTurns));
									var latestYear = $elm$core$List$maximum(sortedYears);
									return A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('session-detail__section')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__section-header')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$h3,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('session-detail__section-title')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text(
																'Turns (' + ($elm$core$String$fromInt(
																	$elm$core$Dict$size(availableTurns)) + ')'))
															])),
														function () {
														var enableBrowserStars = A2(
															$elm$core$Maybe$withDefault,
															false,
															A2(
																$elm$core$Maybe$map,
																function ($) {
																	return $.dL;
																},
																model.a1));
														return A2(
															$elm$html$Html$div,
															_List_fromArray(
																[
																	$elm$html$Html$Attributes$class('session-detail__section-actions')
																]),
															_List_fromArray(
																[
																	enableBrowserStars ? A2(
																	$elm$html$Html$button,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('btn btn--primary btn--sm'),
																			$elm$html$Html$Attributes$disabled(true),
																			$elm$html$Html$Attributes$title('You enabled Stars! in browser. Do not mix Stars! executables to manipulate files.')
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Launch Stars!')
																		])) : (hasStarsExe ? A2(
																	$elm$html$Html$button,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('btn btn--primary btn--sm'),
																			$elm$html$Html$Events$onClick(
																			$author$project$Msg$TurnFilesMsg(
																				$author$project$Update$TurnFiles$LaunchStars(session.d9)))
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Launch Stars!')
																		])) : A2(
																	$elm$html$Html$button,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('btn btn--primary btn--sm'),
																			$elm$html$Html$Attributes$disabled(true),
																			$elm$html$Html$Attributes$title('stars.exe not found in game directory. Enable auto-download in Settings or manually copy stars.exe.')
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Launch Stars!')
																		]))),
																	A2(
																	$elm$html$Html$button,
																	_List_fromArray(
																		[
																			$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
																			$elm$html$Html$Events$onClick(
																			$author$project$Msg$TurnFilesMsg(
																				$author$project$Update$TurnFiles$OpenGameDir(session.d9)))
																		]),
																	_List_fromArray(
																		[
																			$elm$html$Html$text('Open Game Dir')
																		])),
																	function () {
																	if (enableBrowserStars) {
																		var _v3 = model.aP;
																		if (!_v3.$) {
																			var serverUrl = _v3.a;
																			return A2(
																				$elm$html$Html$button,
																				_List_fromArray(
																					[
																						$elm$html$Html$Attributes$class('btn btn--primary btn--sm'),
																						$elm$html$Html$Events$onClick(
																						$author$project$Msg$AdminMsg(
																							A2($author$project$Update$Admin$OpenStarsBrowser, serverUrl, session.d9))),
																						$elm$html$Html$Attributes$title('Play Stars! in the browser using DOSBox emulation')
																					]),
																				_List_fromArray(
																					[
																						$elm$html$Html$text('Play in Browser')
																					]));
																		} else {
																			return $elm$html$Html$text('');
																		}
																	} else {
																		return $elm$html$Html$text('');
																	}
																}(),
																	function () {
																	var _v4 = _Utils_Tuple2(
																		latestYear,
																		A2($elm$core$Dict$get, session.d9, serverData.cQ));
																	if ((!_v4.a.$) && (!_v4.b.$)) {
																		var year = _v4.a.a;
																		var race = _v4.b.a;
																		var _v5 = A2(
																			$elm$core$Maybe$andThen,
																			$elm$core$Dict$get(year),
																			A2($elm$core$Dict$get, session.d9, serverData.cT));
																		if (!_v5.$) {
																			return A2(
																				$elm$html$Html$button,
																				_List_fromArray(
																					[
																						$elm$html$Html$Attributes$class('btn btn--secondary btn--sm'),
																						$elm$html$Html$Events$onClick(
																						$author$project$Msg$MapViewerMsg(
																							A4($author$project$Update$MapViewer$OpenMapViewer, session.d9, year, race.eA, currentPlayerNumber)))
																					]),
																				_List_fromArray(
																					[
																						$elm$html$Html$text('View Map')
																					]));
																		} else {
																			return $elm$html$Html$text('');
																		}
																	} else {
																		return $elm$html$Html$text('');
																	}
																}()
																]));
													}()
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('session-detail__turns')
													]),
												A2(
													$elm$core$List$map,
													function (year) {
														return A4(
															$author$project$View$SessionDetail$viewTurnItem,
															session.d9,
															year,
															_Utils_eq(
																latestYear,
																$elm$core$Maybe$Just(year)),
															A2($elm$core$Dict$get, year, ordersStatusByYear));
													},
													sortedYears))
											]));
								} else {
									return $elm$html$Html$text('');
								}
							}()
							]));
				}()
				]));
	});
var $author$project$View$Layout$viewDisconnectedState = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('empty-state')
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty-state__icon')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('!')
				])),
			A2(
			$elm$html$Html$h2,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty-state__title')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Not Connected')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty-state__description')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Click on the server to connect.')
				]))
		]));
var $author$project$View$Layout$viewEmptyState = A2(
	$elm$html$Html$div,
	_List_fromArray(
		[
			$elm$html$Html$Attributes$class('empty-state')
		]),
	_List_fromArray(
		[
			A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty-state__icon')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('+')
				])),
			A2(
			$elm$html$Html$h2,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty-state__title')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Welcome to Astrum')
				])),
			A2(
			$elm$html$Html$p,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('empty-state__description')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text('Select a server from the sidebar to get started, or add a new server.')
				]))
		]));
var $author$project$Model$ArchivedSessions = 6;
var $author$project$Update$Sessions$FetchArchivedSessions = {$: 5};
var $author$project$Model$InvitedSessions = 3;
var $author$project$Model$JoinableSessions = 4;
var $author$project$Model$MySessions = 1;
var $author$project$Model$MyTurn = 5;
var $author$project$Update$Sessions$OpenCreateSessionDialog = {$: 8};
var $author$project$Model$PublicSessions = 2;
var $author$project$Update$Sessions$RefreshSessions = {$: 4};
var $author$project$View$SessionList$hasUnsubmittedTurn = F3(
	function (userId, ordersStatusDict, session) {
		if (!$author$project$Api$Session$isStarted(session)) {
			return false;
		} else {
			var _v0 = $elm$core$List$head(
				A2(
					$elm$core$List$filter,
					function (p) {
						return _Utils_eq(p.fP, userId);
					},
					session.eT));
			if (_v0.$ === 1) {
				return false;
			} else {
				var player = _v0.a;
				var _v1 = A2($elm$core$Dict$get, session.d9, ordersStatusDict);
				if (_v1.$ === 1) {
					return false;
				} else {
					var yearDict = _v1.a;
					var _v2 = A2(
						$elm$core$Maybe$andThen,
						function (y) {
							return A2($elm$core$Dict$get, y, yearDict);
						},
						$elm$core$List$maximum(
							$elm$core$Dict$keys(yearDict)));
					if (_v2.$ === 1) {
						return false;
					} else {
						var ordersStatus = _v2.a;
						var _v3 = $elm$core$List$head(
							A2(
								$elm$core$List$filter,
								function (pos) {
									return _Utils_eq(pos.eS, player.eS);
								},
								ordersStatus.eT));
						if (_v3.$ === 1) {
							return false;
						} else {
							var playerOrderStatus = _v3.a;
							return !playerOrderStatus.fx;
						}
					}
				}
			}
		}
	});
var $author$project$View$SessionList$isPlayerInSession = F2(
	function (userId, session) {
		return A2(
			$elm$core$List$any,
			function (p) {
				return _Utils_eq(p.fP, userId);
			},
			session.eT);
	});
var $author$project$View$SessionList$isUserInSession = F2(
	function (userId, session) {
		return A2($elm$core$List$member, userId, session.er) || A2($elm$core$List$member, userId, session.ep);
	});
var $author$project$View$SessionList$filterSessions = F4(
	function (maybeUserId, filter, sessions, ordersStatusDict) {
		var notArchived = function (s) {
			return !$author$project$Api$Session$isArchived(s);
		};
		switch (filter) {
			case 0:
				return A2($elm$core$List$filter, notArchived, sessions);
			case 1:
				if (!maybeUserId.$) {
					var userId = maybeUserId.a;
					return A2(
						$elm$core$List$filter,
						function (s) {
							return A2($author$project$View$SessionList$isUserInSession, userId, s) && notArchived(s);
						},
						sessions);
				} else {
					return _List_Nil;
				}
			case 2:
				return A2(
					$elm$core$List$filter,
					function (s) {
						return s.ej && notArchived(s);
					},
					sessions);
			case 3:
				return A2(
					$elm$core$List$filter,
					function (s) {
						return s.eQ && notArchived(s);
					},
					sessions);
			case 4:
				if (!maybeUserId.$) {
					var userId = maybeUserId.a;
					return A2(
						$elm$core$List$filter,
						function (s) {
							return notArchived(s) && ((!$author$project$Api$Session$isStarted(s)) && ((!A2($author$project$View$SessionList$isUserInSession, userId, s)) && ((!A2($author$project$View$SessionList$isPlayerInSession, userId, s)) && ((s.ej || s.eQ) && ($elm$core$List$length(s.eT) < 16)))));
						},
						sessions);
				} else {
					return A2(
						$elm$core$List$filter,
						function (s) {
							return notArchived(s) && ((!$author$project$Api$Session$isStarted(s)) && (s.ej && ($elm$core$List$length(s.eT) < 16)));
						},
						sessions);
				}
			case 5:
				if (!maybeUserId.$) {
					var userId = maybeUserId.a;
					return A2(
						$elm$core$List$filter,
						A2($author$project$View$SessionList$hasUnsubmittedTurn, userId, ordersStatusDict),
						sessions);
				} else {
					return _List_Nil;
				}
			default:
				return A2($elm$core$List$filter, $author$project$Api$Session$isArchived, sessions);
		}
	});
var $author$project$Update$Sessions$SetSessionFilter = function (a) {
	return {$: 3, a: a};
};
var $author$project$View$SessionList$viewFilterButton = F3(
	function (filter, label, activeFilter) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('filter-btn'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'is-active',
							_Utils_eq(filter, activeFilter))
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$SessionsMsg(
						$author$project$Update$Sessions$SetSessionFilter(filter)))
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(label)
				]));
	});
var $author$project$View$SessionList$viewFilterButtonWithTooltip = F4(
	function (filter, label, activeFilter, tooltip) {
		return A2(
			$elm$html$Html$button,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('filter-btn'),
					$elm$html$Html$Attributes$classList(
					_List_fromArray(
						[
							_Utils_Tuple2(
							'is-active',
							_Utils_eq(filter, activeFilter))
						])),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$SessionsMsg(
						$author$project$Update$Sessions$SetSessionFilter(filter))),
					A2($elm$html$Html$Attributes$attribute, 'title', tooltip)
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(label)
				]));
	});
var $author$project$Update$SessionDetail$ViewSessionDetail = function (a) {
	return {$: 0, a: a};
};
var $author$project$View$SessionList$viewSessionCard = F4(
	function (maybeUserId, allSessionTurns, allSessionOrdersStatus, session) {
		var isAlreadyMemberOrManager = function () {
			if (!maybeUserId.$) {
				var userId = maybeUserId.a;
				return A2($author$project$View$SessionList$isUserInSession, userId, session);
			} else {
				return false;
			}
		}();
		var maybeTurnInfo = function () {
			if ($author$project$Api$Session$isStarted(session) && isAlreadyMemberOrManager) {
				var sessionTurns = A2(
					$elm$core$Maybe$withDefault,
					$elm$core$Dict$empty,
					A2($elm$core$Dict$get, session.d9, allSessionTurns));
				var ordersStatus = A2(
					$elm$core$Maybe$withDefault,
					$elm$core$Dict$empty,
					A2($elm$core$Dict$get, session.d9, allSessionOrdersStatus));
				var latestYear = $elm$core$List$maximum(
					$elm$core$Dict$keys(sessionTurns));
				return A2(
					$elm$core$Maybe$map,
					function (year) {
						return {
							b6: A2($elm$core$Dict$get, year, ordersStatus),
							df: year
						};
					},
					latestYear);
			} else {
				return $elm$core$Maybe$Nothing;
			}
		}();
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('session-card'),
					$elm$html$Html$Events$onClick(
					$author$project$Msg$SessionDetailMsg(
						$author$project$Update$SessionDetail$ViewSessionDetail(session.d9)))
				]),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-card__header')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$h3,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-card__title')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(session.ey)
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-card__badges')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__badge'),
											$elm$html$Html$Attributes$classList(
											_List_fromArray(
												[
													_Utils_Tuple2('is-public', session.ej),
													_Utils_Tuple2('is-private', !session.ej)
												]))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											session.ej ? 'Public' : 'Private')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__badge'),
											$elm$html$Html$Attributes$classList(
											_List_fromArray(
												[
													_Utils_Tuple2(
													'is-started',
													$author$project$Api$Session$isStarted(session)),
													_Utils_Tuple2(
													'is-archived',
													$author$project$Api$Session$isArchived(session)),
													_Utils_Tuple2(
													'is-not-started',
													(!$author$project$Api$Session$isStarted(session)) && (!$author$project$Api$Session$isArchived(session)))
												]))
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$author$project$Api$Session$isArchived(session) ? 'Archived' : ($author$project$Api$Session$isStarted(session) ? 'Started' : 'Not Started'))
										]))
								]))
						])),
					function () {
					if (!maybeTurnInfo.$) {
						var turnInfo = maybeTurnInfo.a;
						return A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-card__turn')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__turn-year')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											'Year ' + $elm$core$String$fromInt(turnInfo.df))
										])),
									function () {
									var _v1 = turnInfo.b6;
									if (!_v1.$) {
										var ordersStatus = _v1.a;
										return $author$project$View$SessionList$viewOrdersSummary(ordersStatus.eT);
									} else {
										return A2(
											$elm$html$Html$span,
											_List_fromArray(
												[
													$elm$html$Html$Attributes$class('session-card__orders-loading')
												]),
											_List_fromArray(
												[
													$elm$html$Html$text('...')
												]));
									}
								}()
								]));
					} else {
						return $elm$html$Html$text('');
					}
				}(),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-card__info')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-card__row')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Managers + Members')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__value')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$fromInt(
												$elm$core$List$length(session.ep) + $elm$core$List$length(session.er)))
										]))
								])),
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-card__row')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__label')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text('Players')
										])),
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-card__value')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(
											$elm$core$String$fromInt(
												$elm$core$List$length(session.eT)))
										]))
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('session-card__footer')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-card__members')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$elm$core$String$fromInt(
										$elm$core$List$length(session.ep) + $elm$core$List$length(session.er)) + ' users')
								])),
							((!isAlreadyMemberOrManager) && (!$author$project$Api$Session$isStarted(session))) ? A2(
							$elm$html$Html$button,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('btn btn-sm btn-primary session-card__action'),
									$elm$html$Html$Events$onClick(
									$author$project$Msg$SessionsMsg(
										$author$project$Update$Sessions$JoinSession(session.d9))),
									A2(
									$elm$html$Html$Events$stopPropagationOn,
									'click',
									$elm$json$Json$Decode$succeed(
										_Utils_Tuple2(
											$author$project$Msg$SessionsMsg(
												$author$project$Update$Sessions$JoinSession(session.d9)),
											true)))
								]),
							_List_fromArray(
								[
									$elm$html$Html$text('Join')
								])) : $elm$html$Html$text('')
						]))
				]));
	});
var $author$project$View$SessionList$viewSessionList = function (model) {
	var serverData = $author$project$Model$getCurrentServerData(model);
	var currentUserId = $author$project$Model$getCurrentUserId(model);
	var filteredSessions = A4($author$project$View$SessionList$filterSessions, currentUserId, model.cM, serverData.cU, serverData.cO);
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('session-list')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('session-list__header')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$h2,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('session-list__title')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Sessions')
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('session-list__actions')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn-secondary btn-sm'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$SessionsMsg($author$project$Update$Sessions$RefreshSessions))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Refresh')
									])),
								A2(
								$elm$html$Html$button,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('btn btn-primary btn-sm'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$SessionsMsg($author$project$Update$Sessions$OpenCreateSessionDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Create Session')
									]))
							])),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('session-list__filters')
							]),
						_List_fromArray(
							[
								A3($author$project$View$SessionList$viewFilterButton, 0, 'All', model.cM),
								A3($author$project$View$SessionList$viewFilterButton, 1, 'My Sessions', model.cM),
								A3($author$project$View$SessionList$viewFilterButton, 2, 'Public', model.cM),
								A3($author$project$View$SessionList$viewFilterButton, 3, 'Invited', model.cM),
								A4($author$project$View$SessionList$viewFilterButtonWithTooltip, 4, 'Joinable', model.cM, 'Sessions you can join (public or invited, with available player slots)'),
								A4($author$project$View$SessionList$viewFilterButtonWithTooltip, 5, 'My Turn', model.cM, 'Sessions where you have a turn to submit'),
								A4($author$project$View$SessionList$viewFilterButtonWithTooltip, 6, 'Archived', model.cM, 'Finished sessions that have been archived')
							]))
					])),
				$elm$core$List$isEmpty(filteredSessions) ? (((model.cM === 6) && (!serverData.a2)) ? A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('session-list__empty')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$p,
						_List_Nil,
						_List_fromArray(
							[
								$elm$html$Html$text('Archived sessions are not loaded by default.')
							])),
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('btn btn-primary'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SessionsMsg($author$project$Update$Sessions$FetchArchivedSessions))
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Fetch Archived Sessions')
							]))
					])) : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('session-list__empty')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text('No sessions found')
					]))) : A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('session-list__grid')
					]),
				A2(
					$elm$core$List$map,
					A3($author$project$View$SessionList$viewSessionCard, currentUserId, serverData.cT, serverData.cO),
					filteredSessions))
			]));
};
var $author$project$View$Layout$viewSessionListOrEmpty = function (model) {
	var _v0 = model.aP;
	if (_v0.$ === 1) {
		return $author$project$View$Layout$viewEmptyState;
	} else {
		var serverUrl = _v0.a;
		return A2($author$project$Model$isConnected, serverUrl, model.aQ) ? $author$project$View$SessionList$viewSessionList(model) : $author$project$View$Layout$viewDisconnectedState;
	}
};
var $author$project$View$Layout$viewContent = function (model) {
	var serverData = $author$project$Model$getCurrentServerData(model);
	var dragPreview = function () {
		var _v2 = model.cK;
		if (!_v2.$) {
			var detail = _v2.a;
			var _v3 = detail.dE;
			if (!_v3.$) {
				var dragState = _v3.a;
				return A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('drag-preview'),
							A2($elm$html$Html$Attributes$style, 'position', 'fixed'),
							A2(
							$elm$html$Html$Attributes$style,
							'left',
							$elm$core$String$fromFloat(dragState.ex - 100) + 'px'),
							A2(
							$elm$html$Html$Attributes$style,
							'top',
							$elm$core$String$fromFloat(dragState.bX - 20) + 'px'),
							A2($elm$html$Html$Attributes$style, 'pointer-events', 'none'),
							A2($elm$html$Html$Attributes$style, 'z-index', '10000')
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$div,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('session-detail__player session-detail__player--drag-clone')
								]),
							_List_fromArray(
								[
									A2(
									$elm$html$Html$span,
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class('session-detail__player-id')
										]),
									_List_fromArray(
										[
											$elm$html$Html$text(dragState.dG)
										]))
								]))
						]));
			} else {
				return $elm$html$Html$text('');
			}
		} else {
			return $elm$html$Html$text('');
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('content')
			]),
		_List_fromArray(
			[
				function () {
				var _v0 = model.cK;
				if (!_v0.$) {
					var detail = _v0.a;
					var _v1 = A2($author$project$Model$getSessionById, detail.fk, serverData.cU);
					if (!_v1.$) {
						var session = _v1.a;
						var ordersStatusByYear = A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Dict$empty,
							A2($elm$core$Dict$get, session.d9, serverData.cO));
						var availableTurns = A2(
							$elm$core$Maybe$withDefault,
							$elm$core$Dict$empty,
							A2($elm$core$Dict$get, session.d9, serverData.cT));
						return A5($author$project$View$SessionDetail$viewSessionDetail, session, detail, availableTurns, ordersStatusByYear, model);
					} else {
						return $author$project$View$Layout$viewSessionListOrEmpty(model);
					}
				} else {
					return $author$project$View$Layout$viewSessionListOrEmpty(model);
				}
			}(),
				dragPreview
			]));
};
var $author$project$Update$Settings$OpenSettingsDialog = {$: 0};
var $author$project$Update$Admin$ToggleUserMenu = {$: 38};
var $elm$html$Html$h1 = _VirtualDom_node('h1');
var $author$project$View$Layout$viewHeader = function (model) {
	var serverName = A2(
		$elm$core$Maybe$withDefault,
		'Astrum',
		A2(
			$elm$core$Maybe$map,
			function ($) {
				return $.ey;
			},
			A2(
				$elm$core$Maybe$andThen,
				function (url) {
					return A2($author$project$Model$getServerByUrl, url, model.cJ);
				},
				model.aP)));
	var serverData = $author$project$Model$getCurrentServerData(model);
	var isGlobalManager = function () {
		var _v3 = serverData.an;
		if (_v3.$ === 2) {
			var info = _v3.a;
			return info.ei;
		} else {
			return false;
		}
	}();
	var hasInvitations = !$elm$core$List$isEmpty(serverData.bL);
	var connectionStatus = function () {
		var _v1 = model.aP;
		if (!_v1.$) {
			var _v2 = serverData.an;
			switch (_v2.$) {
				case 2:
					var info = _v2.a;
					return A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('header__user-btn is-connected'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$ToggleUserMenu))
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('status-dot')
									]),
								_List_Nil),
								$elm$html$Html$text(info.aX),
								hasInvitations ? A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('header__notification-dot')
									]),
								_List_Nil) : $elm$html$Html$text(''),
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('header__user-arrow')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('▼')
									]))
							]));
				case 1:
					return A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('header__status is-connecting')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('status-dot')
									]),
								_List_Nil),
								$elm$html$Html$text('Connecting...')
							]));
				case 3:
					return A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('header__status is-error')
							]),
						_List_fromArray(
							[
								A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('status-dot')
									]),
								_List_Nil),
								$elm$html$Html$text('Error')
							]));
				default:
					return A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('header__status is-disconnected')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('Not connected')
							]));
			}
		} else {
			return $elm$html$Html$text('');
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('header')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('header__actions')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('header__settings-btn'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$SettingsMsg($author$project$Update$Settings$OpenSettingsDialog)),
								$elm$html$Html$Attributes$title('Settings')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('⚙')
							])),
						function () {
						var _v0 = model.aP;
						if (!_v0.$) {
							var isFetching = serverData.bs;
							var btnClass = isFetching ? 'header__refresh-btn is-loading' : 'header__refresh-btn';
							return A2(
								$elm$html$Html$button,
								_Utils_ap(
									_List_fromArray(
										[
											$elm$html$Html$Attributes$class(btnClass),
											$elm$html$Html$Attributes$title('Refresh')
										]),
									isFetching ? _List_fromArray(
										[
											$elm$html$Html$Attributes$disabled(true)
										]) : _List_fromArray(
										[
											$elm$html$Html$Events$onClick(
											$author$project$Msg$SessionsMsg($author$project$Update$Sessions$RefreshSessions))
										])),
								_List_fromArray(
									[
										$elm$html$Html$text('⟳')
									]));
						} else {
							return $elm$html$Html$text('');
						}
					}(),
						isGlobalManager ? A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('header__admin-btn'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$OpenUsersListDialog)),
								$elm$html$Html$Attributes$title('Manage Users')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('👤'),
								(serverData.cd > 0) ? A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('header__pending-badge')
									]),
								_List_Nil) : $elm$html$Html$text('')
							])) : $elm$html$Html$text('')
					])),
				A2(
				$elm$html$Html$h1,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('header__title')
					]),
				_List_fromArray(
					[
						$elm$html$Html$text(serverName)
					])),
				connectionStatus
			]));
};
var $author$project$Update$UI$ClearError = {$: 0};
var $author$project$View$Layout$viewStatusBar = function (model) {
	var serverData = $author$project$Model$getCurrentServerData(model);
	var statusText = function () {
		var _v4 = serverData.an;
		switch (_v4.$) {
			case 2:
				var info = _v4.a;
				return 'Connected as ' + info.aX;
			case 1:
				return 'Connecting...';
			case 3:
				var err = _v4.a;
				return 'Error: ' + err;
			default:
				var _v5 = model.aP;
				if (!_v5.$) {
					return 'Not connected';
				} else {
					return 'Select a server';
				}
		}
	}();
	var formatDuration = function (ms) {
		var seconds = ms / 1000;
		var formatted = function (parts) {
			_v2$2:
			while (true) {
				if (parts.b) {
					if (parts.b.b) {
						if (!parts.b.b.b) {
							var whole = parts.a;
							var _v3 = parts.b;
							var decimal = _v3.a;
							return whole + ('.' + A2($elm$core$String$left, 3, decimal + '000'));
						} else {
							break _v2$2;
						}
					} else {
						var whole = parts.a;
						return whole + '.000';
					}
				} else {
					break _v2$2;
				}
			}
			return $elm$core$String$fromFloat(seconds);
		}(
			A2(
				$elm$core$String$split,
				'.',
				$elm$core$String$fromFloat(seconds)));
		return formatted + 's';
	};
	var sessionCountText = function () {
		var _v1 = serverData.bR;
		if (!_v1.$) {
			var result = _v1.a;
			return $elm$core$String$fromInt(result.fj) + (' sessions in ' + formatDuration(result.dI));
		} else {
			return $elm$core$String$fromInt(
				$elm$core$List$length(serverData.cU)) + ' sessions';
		}
	}();
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('status-bar')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('status-bar__left')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('status-bar__item')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(statusText)
							])),
						function () {
						var _v0 = model.dN;
						if (!_v0.$) {
							var err = _v0.a;
							return A2(
								$elm$html$Html$span,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('status-bar__item status-bar__error status-bar__error--dismissible'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$UIMsg($author$project$Update$UI$ClearError)),
										$elm$html$Html$Attributes$title('Click to dismiss')
									]),
								_List_fromArray(
									[
										$elm$html$Html$text(err),
										A2(
										$elm$html$Html$span,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('status-bar__error-dismiss')
											]),
										_List_fromArray(
											[
												$elm$html$Html$text('✕')
											]))
									]));
						} else {
							return $elm$html$Html$text('');
						}
					}()
					])),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('status-bar__right')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$span,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('status-bar__item')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text(sessionCountText)
							]))
					]))
			]));
};
var $author$project$View$Layout$viewMainContent = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('main-content')
			]),
		_List_fromArray(
			[
				$author$project$View$Layout$viewHeader(model),
				$author$project$View$Layout$viewContent(model),
				$author$project$View$Layout$viewStatusBar(model)
			]));
};
var $author$project$Update$Server$OpenAddServerDialog = {$: 8};
var $author$project$Update$Server$SelectServer = function (a) {
	return {$: 1, a: a};
};
var $author$project$Update$DragDrop$ServerDragEnter = function (a) {
	return {$: 8, a: a};
};
var $author$project$Update$DragDrop$ServerDragLeave = {$: 9};
var $author$project$Update$Server$ShowContextMenu = F3(
	function (a, b, c) {
		return {$: 17, a: a, b: b, c: c};
	});
var $author$project$View$ServerBar$onContextMenu = function (serverUrl) {
	return A2(
		$elm$html$Html$Events$preventDefaultOn,
		'contextmenu',
		A3(
			$elm$json$Json$Decode$map2,
			F2(
				function (x, y) {
					return _Utils_Tuple2(
						$author$project$Msg$ServerMsg(
							A3($author$project$Update$Server$ShowContextMenu, serverUrl, x, y)),
						true);
				}),
			A2($elm$json$Json$Decode$field, 'clientX', $elm$json$Json$Decode$float),
			A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float)));
};
var $author$project$Update$DragDrop$ServerDragStart = F2(
	function (a, b) {
		return {$: 6, a: a, b: b};
	});
var $author$project$View$ServerBar$onMouseDownServer = function (serverUrl) {
	return A2(
		$elm$html$Html$Events$preventDefaultOn,
		'mousedown',
		A3(
			$elm$json$Json$Decode$map2,
			F2(
				function (y, button) {
					return (!button) ? _Utils_Tuple2(
						$author$project$Msg$DragDropMsg(
							A2($author$project$Update$DragDrop$ServerDragStart, serverUrl, y)),
						true) : _Utils_Tuple2($author$project$Msg$NoOp, false);
				}),
			A2($elm$json$Json$Decode$field, 'clientY', $elm$json$Json$Decode$float),
			A2($elm$json$Json$Decode$field, 'button', $elm$json$Json$Decode$int)));
};
var $elm$html$Html$Events$onMouseEnter = function (msg) {
	return A2(
		$elm$html$Html$Events$on,
		'mouseenter',
		$elm$json$Json$Decode$succeed(msg));
};
var $elm$core$String$concat = function (strings) {
	return A2($elm$core$String$join, '', strings);
};
var $elm$core$String$toUpper = _String_toUpper;
var $elm$core$String$words = _String_words;
var $author$project$View$ServerBar$serverInitials = function (name) {
	return $elm$core$String$toUpper(
		$elm$core$String$concat(
			A2(
				$elm$core$List$take,
				2,
				A2(
					$elm$core$List$map,
					$elm$core$String$left(1),
					$elm$core$String$words(name)))));
};
var $author$project$View$ServerBar$viewServerButton = F4(
	function (selectedUrl, serverData, dragState, server) {
		var isSelected = _Utils_eq(
			selectedUrl,
			$elm$core$Maybe$Just(server.fM));
		var isDragging = function () {
			if (!dragState.$) {
				var ds = dragState.a;
				return _Utils_eq(ds.dH, server.fM);
			} else {
				return false;
			}
		}();
		var isDraggedOver = function () {
			if (!dragState.$) {
				var ds = dragState.a;
				return _Utils_eq(
					ds.dD,
					$elm$core$Maybe$Just(server.fM));
			} else {
				return false;
			}
		}();
		var dragEvents = _List_fromArray(
			[
				$author$project$View$ServerBar$onMouseDownServer(server.fM),
				$elm$html$Html$Events$onMouseEnter(
				$author$project$Msg$DragDropMsg(
					$author$project$Update$DragDrop$ServerDragEnter(server.fM))),
				$elm$html$Html$Events$onMouseLeave(
				$author$project$Msg$DragDropMsg($author$project$Update$DragDrop$ServerDragLeave))
			]);
		var connectionState = A2($author$project$Model$getConnectionState, server.fM, serverData);
		var statusClass = function () {
			switch (connectionState.$) {
				case 2:
					return 'is-online';
				case 1:
					return 'is-connecting';
				case 3:
					return 'is-offline';
				default:
					return 'is-offline';
			}
		}();
		return A2(
			$elm$html$Html$div,
			_Utils_ap(
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('server-button'),
						$elm$html$Html$Attributes$classList(
						_List_fromArray(
							[
								_Utils_Tuple2('is-selected', isSelected),
								_Utils_Tuple2('is-dragging', isDragging),
								_Utils_Tuple2('is-drag-over', isDraggedOver)
							]))
					]),
				dragEvents),
			_List_fromArray(
				[
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('server-button__indicator')
						]),
					_List_Nil),
					A2(
					$elm$html$Html$button,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('server-button__btn'),
							$elm$html$Html$Events$onClick(
							$author$project$Msg$ServerMsg(
								$author$project$Update$Server$SelectServer(server.fM))),
							$author$project$View$ServerBar$onContextMenu(server.fM),
							$elm$html$Html$Attributes$title(server.ey)
						]),
					_List_fromArray(
						[
							A2(
							$elm$html$Html$span,
							_List_fromArray(
								[
									$elm$html$Html$Attributes$class('server-button__initials')
								]),
							_List_fromArray(
								[
									$elm$html$Html$text(
									$author$project$View$ServerBar$serverInitials(server.ey))
								]))
						])),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('server-button__status ' + statusClass)
						]),
					_List_Nil),
					A2(
					$elm$html$Html$div,
					_List_fromArray(
						[
							$elm$html$Html$Attributes$class('server-tooltip')
						]),
					_List_fromArray(
						[
							$elm$html$Html$text(server.ey)
						]))
				]));
	});
var $author$project$View$ServerBar$viewServerBar = function (model) {
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('server-bar')
			]),
		_List_fromArray(
			[
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('server-bar__list')
					]),
				A2(
					$elm$core$List$map,
					A3($author$project$View$ServerBar$viewServerButton, model.aP, model.aQ, model.cI),
					model.cJ)),
				A2(
				$elm$html$Html$div,
				_List_fromArray(
					[
						$elm$html$Html$Attributes$class('server-bar__bottom')
					]),
				_List_fromArray(
					[
						A2(
						$elm$html$Html$button,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('add-server-btn'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$ServerMsg($author$project$Update$Server$OpenAddServerDialog)),
								$elm$html$Html$Attributes$title('Add Server')
							]),
						_List_fromArray(
							[
								$elm$html$Html$text('+')
							]))
					]))
			]));
};
var $author$project$View$Layout$viewToast = function (maybeMessage) {
	if (!maybeMessage.$) {
		var message = maybeMessage.a;
		return A2(
			$elm$html$Html$div,
			_List_fromArray(
				[
					$elm$html$Html$Attributes$class('toast toast--success')
				]),
			_List_fromArray(
				[
					$elm$html$Html$text(message)
				]));
	} else {
		return $elm$html$Html$text('');
	}
};
var $author$project$Update$Admin$CopyApiKey = function (a) {
	return {$: 40, a: a};
};
var $author$project$Update$Admin$CopyToClipboard = function (a) {
	return {$: 42, a: a};
};
var $author$project$Update$Admin$HideUserMenu = {$: 39};
var $author$project$Update$Admin$OpenChangeApikeyDialog = {$: 34};
var $author$project$Update$SessionDetail$OpenInvitationsDialog = {$: 8};
var $author$project$Update$Races$OpenRacesDialog = {$: 0};
var $author$project$View$Menus$viewUserMenu = function (model) {
	if (!model.cV) {
		return $elm$html$Html$text('');
	} else {
		var _v0 = model.aP;
		if (_v0.$ === 1) {
			return $elm$html$Html$text('');
		} else {
			var serverUrl = _v0.a;
			var serverData = $author$project$Model$getCurrentServerData(model);
			var maybeSerialKey = function () {
				var _v2 = serverData.an;
				if (_v2.$ === 2) {
					var info = _v2.a;
					return $elm$core$String$isEmpty(info.fg) ? $elm$core$Maybe$Nothing : $elm$core$Maybe$Just(info.fg);
				} else {
					return $elm$core$Maybe$Nothing;
				}
			}();
			return A2(
				$elm$html$Html$div,
				_List_Nil,
				_List_fromArray(
					[
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('user-menu-backdrop'),
								$elm$html$Html$Events$onClick(
								$author$project$Msg$AdminMsg($author$project$Update$Admin$HideUserMenu))
							]),
						_List_Nil),
						A2(
						$elm$html$Html$div,
						_List_fromArray(
							[
								$elm$html$Html$Attributes$class('user-menu')
							]),
						_List_fromArray(
							[
								function () {
								if (!maybeSerialKey.$) {
									var serialKey = maybeSerialKey.a;
									return A2(
										$elm$html$Html$div,
										_List_fromArray(
											[
												$elm$html$Html$Attributes$class('user-menu__serial')
											]),
										_List_fromArray(
											[
												A2(
												$elm$html$Html$span,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('user-menu__serial-label')
													]),
												_List_fromArray(
													[
														$elm$html$Html$text('Serial Key:')
													])),
												A2(
												$elm$html$Html$div,
												_List_fromArray(
													[
														$elm$html$Html$Attributes$class('user-menu__value-row')
													]),
												_List_fromArray(
													[
														A2(
														$elm$html$Html$span,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('user-menu__serial-value')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text(serialKey)
															])),
														A2(
														$elm$html$Html$button,
														_List_fromArray(
															[
																$elm$html$Html$Attributes$class('user-menu__copy-btn'),
																$elm$html$Html$Events$onClick(
																$author$project$Msg$AdminMsg(
																	$author$project$Update$Admin$CopyToClipboard(serialKey))),
																A2($elm$html$Html$Attributes$attribute, 'title', 'Copy to clipboard')
															]),
														_List_fromArray(
															[
																$elm$html$Html$text('\uD83D\uDCCB')
															]))
													]))
											]));
								} else {
									return $elm$html$Html$text('');
								}
							}(),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__separator')
									]),
								_List_Nil),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__item'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$RacesMsg($author$project$Update$Races$OpenRacesDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('My Races')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__item'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$SessionDetailMsg($author$project$Update$SessionDetail$OpenInvitationsDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Invitations')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__separator')
									]),
								_List_Nil),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__item'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg(
											$author$project$Update$Admin$CopyApiKey(serverUrl)))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Copy API Key')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__item'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AdminMsg($author$project$Update$Admin$OpenChangeApikeyDialog))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Change API Key')
									])),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__separator')
									]),
								_List_Nil),
								A2(
								$elm$html$Html$div,
								_List_fromArray(
									[
										$elm$html$Html$Attributes$class('user-menu__item'),
										$elm$html$Html$Events$onClick(
										$author$project$Msg$AuthMsg(
											$author$project$Update$Auth$Disconnect(serverUrl)))
									]),
								_List_fromArray(
									[
										$elm$html$Html$text('Disconnect')
									]))
							]))
					]));
		}
	}
};
var $author$project$View$Layout$view = function (model) {
	var isServerDragging = !_Utils_eq(model.cI, $elm$core$Maybe$Nothing);
	var isPlayerDragging = function () {
		var _v0 = model.cK;
		if (!_v0.$) {
			var detail = _v0.a;
			return !_Utils_eq(detail.dE, $elm$core$Maybe$Nothing);
		} else {
			return false;
		}
	}();
	var isDragging = isPlayerDragging || isServerDragging;
	return A2(
		$elm$html$Html$div,
		_List_fromArray(
			[
				$elm$html$Html$Attributes$class('app'),
				$elm$html$Html$Attributes$classList(
				_List_fromArray(
					[
						_Utils_Tuple2('app--dragging', isDragging)
					]))
			]),
		_List_fromArray(
			[
				$author$project$View$ServerBar$viewServerBar(model),
				$author$project$View$Layout$viewMainContent(model),
				A2($author$project$View$Menus$viewContextMenu, model.bb, model.aQ),
				$author$project$View$Menus$viewUserMenu(model),
				$author$project$View$Dialog$viewDialog(model),
				$author$project$View$Layout$viewToast(model.c5)
			]));
};
var $author$project$View$view = $author$project$View$Layout$view;
var $author$project$Main$main = $elm$browser$Browser$element(
	{eb: $author$project$Main$init, fy: $author$project$Subscriptions$subscriptions, fL: $author$project$Update$update, f7: $author$project$View$view});
_Platform_export({'Main':{'init':$author$project$Main$main(
	$elm$json$Json$Decode$succeed(
		{}))(0)}});}(this));