/* Slotly "Booking form" block. Plain script, no build step: uses the editor's own React. */
(function (wp, data) {
	if (!wp || !wp.blocks || !data) return;
	var el = wp.element.createElement;
	var __ = wp.i18n.__;
	var be = wp.blockEditor;
	var C = wp.components;
	var product = data.product || 'Slotly';

	function opts(list, any) {
		return [{ value: '', label: any }].concat(list || []);
	}
	function nameOf(list, v) {
		for (var i = 0; i < (list || []).length; i++) if (list[i].value === v) return list[i].label;
		return v;
	}
	var icon = el(
		'svg',
		{ width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
		el('rect', { x: 3, y: 4.5, width: 18, height: 16, rx: 3 }),
		el('path', { d: 'M3 9.5h18M8 2.5v4M16 2.5v4M8.5 15l2.2 2.2 4.8-4.7' })
	);

	wp.blocks.registerBlockType('slotly/booking-form', {
		apiVersion: 3,
		title: __('Booking form', 'slotly-booking'),
		description: __('The booking form, where people choose a service and time and book.', 'slotly-booking'),
		category: 'widgets',
		icon: icon,
		keywords: ['booking', 'appointment', 'calendar', product],
		attributes: {
			service: { type: 'string', default: '' },
			category: { type: 'string', default: '' },
			clinic: { type: 'string', default: '' },
			layout: { type: 'string', default: 'card' },
			flow: { type: 'string', default: '' },
			person: { type: 'string', default: '' },
			start: { type: 'string', default: '' },
			plan: { type: 'string', default: '' },
			gift: { type: 'string', default: '' },
			services: { type: 'string', default: '' },
			group: { type: 'string', default: '' },
			addons: { type: 'string', default: '' },
		},
		supports: { html: false, align: ['wide', 'full'] },
		edit: function (props) {
			var a = props.attributes;
			var set = function (k) {
				return function (v) {
					var o = {};
					o[k] = v;
					props.setAttributes(o);
				};
			};
			var picked = [];
			if (a.service) picked.push(__('Service', 'slotly-booking') + ': ' + nameOf(data.services, a.service));
			else if (a.category) picked.push(__('Category', 'slotly-booking') + ': ' + nameOf(data.categories, a.category));
			else picked.push(__('All services', 'slotly-booking'));
			if (a.clinic) picked.push(__('Location', 'slotly-booking') + ': ' + nameOf(data.clinics, a.clinic));
			picked.push(a.layout === 'inline' ? __('Inline', 'slotly-booking') : __('Card', 'slotly-booking'));

			var box = {
				display: 'flex', alignItems: 'center', gap: '16px', padding: '22px 24px', borderRadius: '18px',
				border: '1px solid rgba(0,0,0,.08)', background: 'linear-gradient(135deg,#f5f8ff,#fff 60%)',
				boxShadow: '0 14px 30px -22px rgba(0,0,0,.35)', fontFamily: '-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",sans-serif',
			};
			var tile = { display: 'grid', placeItems: 'center', width: '48px', height: '48px', borderRadius: '14px', background: '#0a84ff', color: '#fff', flex: 'none' };

			return el(
				'div',
				be.useBlockProps(),
				el(
					be.InspectorControls,
					null,
					el(
						C.PanelBody,
						{ title: __('What the form shows', 'slotly-booking'), initialOpen: true },
						el(C.SelectControl, { label: __('Service', 'slotly-booking'), value: a.service, options: opts(data.services, __('Let people choose', 'slotly-booking')), onChange: set('service'), help: __('Pick one to skip straight to its times.', 'slotly-booking'), __nextHasNoMarginBottom: true }),
						el(C.SelectControl, { label: __('Category', 'slotly-booking'), value: a.category, options: opts(data.categories, __('All categories', 'slotly-booking')), onChange: set('category'), disabled: !!a.service, __nextHasNoMarginBottom: true }),
						el(C.SelectControl, { label: __('Location', 'slotly-booking'), value: a.clinic, options: opts(data.clinics, __('Let people choose', 'slotly-booking')), onChange: set('clinic'), __nextHasNoMarginBottom: true }),
						el(C.SelectControl, { label: __('Layout', 'slotly-booking'), value: a.layout, options: [{ value: 'card', label: __('Card', 'slotly-booking') }, { value: 'inline', label: __('Inline, no card', 'slotly-booking') }], onChange: set('layout'), __nextHasNoMarginBottom: true })
					),
					el(
						C.PanelBody,
						{ title: (data.styleLabels || {}).flow || __('Booking style', 'slotly-booking'), initialOpen: false },
						['flow', 'person', 'start'].map(function (k) {
							return el(C.SelectControl, { key: k, label: (data.styleLabels || {})[k] || k, value: a[k], options: (data.style || {})[k] || [], onChange: set(k), __nextHasNoMarginBottom: true });
						})
					),
					(data.style || {}).plan || (data.style || {}).gift
						? el(
								C.PanelBody,
								{ title: __('What it sells', 'slotly-booking'), initialOpen: false },
								['plan', 'gift']
									.filter(function (k) {
										return (data.style || {})[k];
									})
									.map(function (k) {
										return el(C.SelectControl, { key: k, label: (data.styleLabels || {})[k] || k, value: a[k], options: data.style[k], onChange: set(k), __nextHasNoMarginBottom: true });
									})
						  )
						: null,
					el(
						C.PanelBody,
						{ title: __('Booking options', 'slotly-booking'), initialOpen: false },
						['services', 'group', 'addons']
							.filter(function (k) {
								return (data.style || {})[k];
							})
							.map(function (k) {
								return el(C.SelectControl, { key: k, label: (data.styleLabels || {})[k] || k, value: a[k], options: data.style[k], onChange: set(k), __nextHasNoMarginBottom: true });
							})
					)
				),
				el(
					'div',
					{ style: box },
					el('span', { style: tile, 'aria-hidden': 'true' }, icon),
					el(
						'div',
						null,
						el('strong', { style: { display: 'block', fontSize: '16px', color: '#1d1d1f' } }, product + ' ' + __('booking form', 'slotly-booking')),
						el('span', { style: { display: 'block', marginTop: '3px', fontSize: '13px', color: '#6e6e73' } }, picked.join(' · ')),
						el('span', { style: { display: 'block', marginTop: '6px', fontSize: '12px', color: '#8e8e93' } }, __('The live form shows on the published page. Change what it shows in the block settings.', 'slotly-booking'))
					)
				)
			);
		},
		save: function () {
			return null;
		},
	});
})(window.wp, window.bdvbBlock);
