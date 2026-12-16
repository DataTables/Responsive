/*! Responsive Bootstrap 5 styling for DataTables
 * Copyright (c) SpryMedia Ltd - datatables.net/license
 */

var Dom = DataTable.Dom;
var _display = DataTable.Responsive.display;
var _original = _display.dialog;
var _dialog;
var _bsDialog;

function getModelEl() {
	if (!_dialog) {
		_dialog = Dom.c('dialog')
			.classAdd('dialog dtr-bs-dialog')
			.append(
				Dom.c('div')
					.classAdd('dialog-header')
					.append(
						Dom.c('button')
							.attr('type', 'button')
							.attr('data-bs-dismiss', 'dialog')
							.attr('aria-label', 'Close')
							.classAdd('btn-close')
					)
			)
			.append(Dom.c('div').classAdd('dialog-body'));
	}

	return _dialog;
}

// Get the Bootstrap library from locally set (legacy) or from DT.
function getBs() {
	let dtBs = DataTable.use('bootstrap');
	let win = DataTable.use('win');

	if (dtBs) {
		return dtBs;
	}

	if (win.bootstrap) {
		return win.bootstrap;
	}

	throw new Error(
		'No Bootstrap library. Set it with `DataTable.use(bootstrap);`'
	);
}

_display.modal = function (options) {
	let dialogEl = getModelEl();
	let localBs = getBs();

	if (!_bsDialog && localBs.Dialog) {
		_bsDialog = new localBs.Dialog(dialogEl.get(0));
	}

	return function (row, update, render, closeCallback) {
		if (!_bsDialog) {
			return _original(row, update, render, closeCallback);
		}
		else {
			var rendered = render();

			if (rendered === false) {
				return false;
			}

			if (!update) {
				if (options && options.header) {
					var header = dialogEl.find('div.dialog-header');
					var button = header.find('button').detach();

					header
						.empty()
						.append(
							Dom.c('h4')
								.classAdd('dialog-title')
								.html(options.header(row))
						)
						.append(button);
				}

				dialogEl.find('div.dialog-body').empty().append(rendered);

				dialogEl.attr('data-dtr-index', row.index()).appendTo('body');

				dialogEl
					.get(0)
					.addEventListener('hidden.bs.dialog', closeCallback, {
						once: true
					});

				_bsDialog.show();
			}
			else {
				if (
					dialogEl.isAttached() &&
					row.index() === dialogEl.attr('data-dtr-index')
				) {
					dialogEl.find('div.dialog-body').empty().append(rendered);
				}
				else {
					// Dialog not shown for this row - do nothing
					return null;
				}
			}

			return true;
		}
	};
};
