# Responsive

Responsive will automatically optimise the table's layout for different screen sizes through the dynamic column visibility control, making your tables useful on desktop and mobile screens.


## Installation

The primary way to obtain Responsive is to use the [DataTables download builder](https://datatables.net/download/) and select the "Responsive" option, along with any other components (and styling) you want to use in your tables.

The download builder provides instructions for how to use the software via the [DataTables CDN](https://cdn.datatables.net), or via a package manager such as NPM ([`datatables.net-responsive`](https://www.npmjs.com/package/datatables.net-responsive)).

See the [documentation](https://datatables.net/manual/extensions/responsive/installation) for full details.


## Basic usage

Responsive is initialised using the `responsive` option in the DataTables constructor - a simple boolean `true` will enable the feature. Further options can be specified using this option as an object - see the documentation for details.

Example:

```js
new DataTable('#myTable', {
    responsive: true
});
```


## Documentation / support

* [Documentation](https://datatables.net/extensions/responsive/)
* [DataTables support forums](http://datatables.net/forums)


## GitHub

If you fancy getting involved with the development of Responsive and help make it better, please refer to its [GitHub repo](https://github.com/DataTables/Responsive).

