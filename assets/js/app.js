
let table; 
function getById(id) {
    $.ajax({
        url: 'controllers/getById.php',
        type: 'GET',
        data: { id: id },
        success: function(response) {
            if(response.status == 'success') {
                $('#id_edit').val(response.data.id)
                $('#nombre_edit').val(response.data.nombre);
                $('#apellido_edit').val(response.data.apellido);
                $('#edad_edit').val(response.data.edad);
                $('#email_edit').val(response.data.email);
                $('#estado_edit').val(response.data.estado);
                $('#editPersona').modal('show');
            }
        }
    });
}

function deletePerson(id) {
    Swal.fire({
        title: '¿Está seguro?',
        text: "No se podrá revertir esta acción",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, eliminar',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            $.ajax({
                url: 'controllers/delete.php',
                type: 'POST',
                data: { id: id },
                success: function(response) {
                    if(response.status == 'success') {
                        Swal.fire({
                            icon: 'success',
                            title: '¡Éxito!',
                            text: response.message,
                            timer: 1500,
                            showConfirmButton: false
                        });
                        table.ajax.reload(null, false);
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: '¡Error!',
                            text: response.message,
                            timer: 1500,
                            showConfirmButton: false
                        });
                    }
                }
            });
        }
    });
}

$(document).ready(function() {
    $('#formAddPersona').on('submit', function(e) {
        e.preventDefault();
        var formData = $(this).serialize();
        $.ajax({
            url: 'controllers/create.php',
            type: 'POST',
            data: formData,
            success: function(response) {
                if(response.status == 'success') {
                    $('#formAddPersona')[0].reset();
                    $('#addPersona').modal('hide');
                    Swal.fire({
                        icon: 'success',
                        title: '¡Éxito!',
                        text: response.message,
                        timer: 1500,
                        showConfirmButton: false
                    });
                    table.ajax.reload(null, false);
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: '¡Error!',
                        text: response.message,
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        });
    });
    $('#formEditPersona').on('submit', function(e) {
        e.preventDefault();
        var formData = $(this).serialize();
        $.ajax({
            url: 'controllers/update.php',
            type: 'POST',
            data: formData,
            success: function(response) {
                if(response.status == 'success') {
                    $('#formEditPersona')[0].reset();
                    $('#editPersona').modal('hide');
                    Swal.fire({
                        icon: 'success',
                        title: '¡Éxito!',
                        text: response.message,
                        timer: 1500,
                        showConfirmButton: false
                    });
                    table.ajax.reload(null, false);
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: '¡Error!',
                        text: response.message,
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            }
        });
    })

    table = $('#personas-list').DataTable({
        processing: true,
        ajax: 'controllers/getData.php',
        columns: [
            { data: 'id' },
            { data: 'nombre' },
            { data: 'apellido' },
            { data: 'edad' },
            { data: 'email' },
            { data: 'acciones', render: function(data, type, row) {
                return '<button onclick="getById('+row.id+')" class="btn btn-primary">Editar</button> <button onclick="deletePerson('+row.id+')" class="btn btn-danger">Eliminar</button>';
            } }
        ]
    });
});