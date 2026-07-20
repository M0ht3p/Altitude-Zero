from odoo import http
from odoo.http import request

class CustomLanding(http.Controller):

    @http.route('/landing', type='http', auth='public', website=True)
    def render_landing(self, **kwargs):
        return request.render('my_custom_theme.standalone_page')